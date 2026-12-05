package com.vocab.word.service;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

import org.apache.poi.ss.usermodel.DataFormatter;
import org.apache.poi.ss.usermodel.FormulaEvaluator;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.vocab.common.ApiException;
import com.vocab.word.dto.ImportResult;
import com.vocab.word.dto.ImportResult.RowError;
import com.vocab.word.dto.NewWord;

/**
 * Imports vocabulary from an Excel file: A = Word, B = Part of speech, C = Phonetic, D = Meaning (all 4 required),
 * row 1 is the header. Duplicates (identical in all 4 columns) are checked via {@link WordService}.
 * The file is parsed without holding a database connection; only the final batch insert runs in a transaction
 * ({@link WordService#insertBatch}). A word added by hand meanwhile makes the insert fail with 409 (unique index).
 */
@Service
public class ExcelImportService {

    public static final long MAX_FILE_SIZE = 5L * 1024 * 1024;
    public static final int MAX_ROWS = 5000;
    private static final int MAX_DUPLICATE_WORDS_SHOWN = 50;
    private static final Set<String> ALLOWED_EXTENSIONS = Set.of("xlsx", "xls");

    private static final int COL_WORD = 0;
    private static final int COL_PART_OF_SPEECH = 1;
    private static final int COL_PHONETIC = 2;
    private static final int COL_MEANING = 3;

    private final WordService wordService;

    public ExcelImportService(WordService wordService) {
        this.wordService = wordService;
    }

    public ImportResult importFile(Long userId, MultipartFile file) {
        validateFile(file);
        try (Workbook workbook = open(file)) {
            return importWorkbook(userId, workbook);
        } catch (IOException e) {
            // Error while closing the workbook, the data has already been processed
            throw new UncheckedIOException(e);
        }
    }

    private static Workbook open(MultipartFile file) {
        try (InputStream in = file.getInputStream()) {
            return WorkbookFactory.create(in);
        } catch (Exception e) {
            // Renamed extension, corrupted file, password-protected file...
            throw ApiException.badRequest("INVALID_FILE", "Không đọc được file. Vui lòng dùng file Excel (.xlsx, .xls) hợp lệ");
        }
    }

    /** Processes an already opened workbook. Kept separate so tests do not need a MultipartFile. */
    public ImportResult importWorkbook(Long userId, Workbook workbook) {
        if (workbook.getNumberOfSheets() == 0) {
            throw ApiException.badRequest("EMPTY_FILE", "File không có dữ liệu");
        }
        Sheet sheet = workbook.getSheetAt(0);
        if (sheet.getLastRowNum() > MAX_ROWS) {
            throw ApiException.badRequest("TOO_MANY_ROWS", "File có quá nhiều dòng (tối đa " + MAX_ROWS + " từ mỗi lần import)");
        }

        DataFormatter formatter = new DataFormatter();
        FormulaEvaluator evaluator = workbook.getCreationHelper().createFormulaEvaluator();

        Set<String> existing = wordService.existingEntryKeys(userId);
        Set<String> seenInFile = new HashSet<>();
        List<NewWord> toInsert = new ArrayList<>();
        List<String> duplicateWords = new ArrayList<>();
        List<RowError> errors = new ArrayList<>();
        int duplicates = 0;

        // Row 0 is the header; reported row numbers follow Excel (starting at 1)
        for (int r = 1; r <= sheet.getLastRowNum(); r++) {
            Row row = sheet.getRow(r);
            int excelRow = r + 1;
            NewWord w = new NewWord(
                    WordService.clean(read(row, COL_WORD, formatter, evaluator)),
                    WordService.clean(read(row, COL_PART_OF_SPEECH, formatter, evaluator)),
                    WordService.clean(read(row, COL_PHONETIC, formatter, evaluator)),
                    WordService.clean(read(row, COL_MEANING, formatter, evaluator)));

            if (w.word().isEmpty() && w.partOfSpeech().isEmpty() && w.phonetic().isEmpty() && w.meaning().isEmpty()) {
                continue; // blank row
            }
            String error = validate(w);
            if (error != null) {
                errors.add(new RowError(excelRow, error));
                continue;
            }
            String key = WordService.entryKey(w);
            // Identical in all 4 columns: repeated in the file keeps only the first row, already in the bank is skipped
            if (!seenInFile.add(key) || existing.contains(key)) {
                duplicates++;
                if (duplicateWords.size() < MAX_DUPLICATE_WORDS_SHOWN) {
                    duplicateWords.add(w.word() + " (" + w.partOfSpeech() + ")");
                }
                continue;
            }
            toInsert.add(w);
        }

        wordService.insertBatch(userId, toInsert);
        return new ImportResult(toInsert.size(), duplicates, duplicateWords, errors);
    }

    /** All 4 columns are required and must not exceed the allowed length. Returns the error reason, or null if valid. */
    private static String validate(NewWord w) {
        List<String> missing = new ArrayList<>();
        if (w.word().isEmpty()) {
            missing.add("Từ mới");
        }
        if (w.partOfSpeech().isEmpty()) {
            missing.add("Loại từ");
        }
        if (w.phonetic().isEmpty()) {
            missing.add("Phiên âm");
        }
        if (w.meaning().isEmpty()) {
            missing.add("Ngữ nghĩa");
        }
        if (!missing.isEmpty()) {
            String prefix = w.word().isEmpty() ? "" : "\"" + w.word() + "\": ";
            return prefix + "Thiếu " + String.join(", ", missing);
        }
        if (w.word().length() > 100) {
            return "Từ mới dài quá 100 ký tự";
        }
        if (w.partOfSpeech().length() > 50) {
            return "Loại từ dài quá 50 ký tự";
        }
        if (w.phonetic().length() > 100) {
            return "Phiên âm dài quá 100 ký tự";
        }
        if (w.meaning().length() > 1000) {
            return "Ngữ nghĩa dài quá 1000 ký tự";
        }
        return null;
    }

    private static String read(Row row, int col, DataFormatter formatter, FormulaEvaluator evaluator) {
        if (row == null || row.getCell(col) == null) {
            return null;
        }
        return formatter.formatCellValue(row.getCell(col), evaluator);
    }

    private static void validateFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw ApiException.badRequest("EMPTY_FILE", "Vui lòng chọn file Excel");
        }
        if (file.getSize() > MAX_FILE_SIZE) {
            throw ApiException.badRequest("FILE_TOO_LARGE", "File vượt quá dung lượng cho phép (5MB)");
        }
        String name = file.getOriginalFilename() == null ? "" : file.getOriginalFilename().toLowerCase(Locale.ROOT);
        String ext = name.contains(".") ? name.substring(name.lastIndexOf('.') + 1) : "";
        if (!ALLOWED_EXTENSIONS.contains(ext)) {
            throw ApiException.badRequest("INVALID_FILE_TYPE", "Chỉ hỗ trợ file Excel (.xlsx, .xls)");
        }
    }
}
