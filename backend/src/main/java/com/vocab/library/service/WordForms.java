package com.vocab.library.service;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Pattern;

/**
 * Possible dictionary forms of an English word as it appears in a text, for looking it up in VOCAB_LIBRARY:
 * the word itself first, then the forms without regular endings (plural, past, -ing, comparative, -ly).
 * Wrong guesses are harmless because only forms that exist in the library are returned.
 */
public final class WordForms {

    /** Letters with an optional apostrophe or hyphen inside (don't, well-known). */
    private static final Pattern WORD = Pattern.compile("[a-z]+(?:['-][a-z]+)*'?");
    public static final int MAX_LENGTH = 40;

    private WordForms() {
    }

    /** Candidate forms, most likely first; empty when the input is not a single word. */
    public static List<String> candidates(String raw) {
        if (raw == null) {
            return List.of();
        }
        String w = raw.trim().toLowerCase(Locale.ROOT).replace('’', '\'');
        if (w.isEmpty() || w.length() > MAX_LENGTH || !WORD.matcher(w).matches()) {
            return List.of();
        }
        Set<String> out = new LinkedHashSet<>();
        out.add(w);
        // Possessive: Tom's, students'
        if (w.endsWith("'s")) {
            w = w.substring(0, w.length() - 2);
            out.add(w);
        } else if (w.endsWith("'")) {
            w = w.substring(0, w.length() - 1);
            out.add(w);
        }
        int n = w.length();

        if (n > 4 && w.endsWith("ies")) {
            out.add(w.substring(0, n - 3) + "y");               // cities → city
        }
        if (n > 3 && w.endsWith("es")) {
            out.add(w.substring(0, n - 2));                      // boxes → box
        }
        if (n > 3 && w.endsWith("s") && !w.endsWith("ss")) {
            out.add(w.substring(0, n - 1));                      // books → book, makes → make
        }

        if (n > 4 && w.endsWith("ied")) {
            out.add(w.substring(0, n - 3) + "y");               // studied → study
        }
        if (n > 3 && w.endsWith("ed")) {
            addStem(out, w.substring(0, n - 2));                 // walked → walk, liked → like, stopped → stop
        }
        if (n > 4 && w.endsWith("ing")) {
            String stem = w.substring(0, n - 3);
            if (stem.endsWith("y") && stem.length() > 1) {
                out.add(stem.substring(0, stem.length() - 1) + "ie"); // lying → lie
            }
            addStem(out, stem);                                  // going → go, making → make, running → run
        }

        if (n > 4 && w.endsWith("ier")) {
            out.add(w.substring(0, n - 3) + "y");               // happier → happy
        }
        if (n > 5 && w.endsWith("iest")) {
            out.add(w.substring(0, n - 4) + "y");               // happiest → happy
        }
        if (n > 3 && w.endsWith("er")) {
            addStem(out, w.substring(0, n - 2));                 // taller → tall, larger → large, bigger → big
        }
        if (n > 4 && w.endsWith("est")) {
            addStem(out, w.substring(0, n - 3));                 // tallest → tall
        }

        if (n > 4 && w.endsWith("ily")) {
            out.add(w.substring(0, n - 3) + "y");               // easily → easy
        }
        if (n > 4 && w.endsWith("ly")) {
            out.add(w.substring(0, n - 2));                      // quickly → quick
        }
        return List.copyOf(out);
    }

    /** Stem left after removing an ending: as is, with a final "e" restored, and without a doubled consonant. */
    private static void addStem(Set<String> out, String stem) {
        if (stem.length() < 2) {
            return;
        }
        out.add(stem);
        out.add(stem + "e");
        int k = stem.length();
        if (k > 2 && stem.charAt(k - 1) == stem.charAt(k - 2) && "aeiou".indexOf(stem.charAt(k - 1)) < 0) {
            out.add(stem.substring(0, k - 1));
        }
    }
}
