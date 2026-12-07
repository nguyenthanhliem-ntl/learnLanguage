package com.vocab.library.dto;

/**
 * One meaning of a word found in the shared level bank (VOCAB_LIBRARY), e.g. for a word tapped in a reading passage.
 *
 * @param note  distinction note for words with the same meaning, may be null
 * @param level level or topic code the entry belongs to (A1..C2, IT, TOPIK1..)
 */
public record LookupEntry(String word, String partOfSpeech, String phonetic, String meaning, String note,
                          String level) {
}
