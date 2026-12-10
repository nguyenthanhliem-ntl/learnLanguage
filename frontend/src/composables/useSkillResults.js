import { reactive, ref, watch } from 'vue'
import { skillsApi } from '@/api/skills'
import { getErrorMessage } from '@/api/errors'

/** Score from which a sentence read aloud counts as correct (speech recognition is never perfect). */
export const SPEAKING_PASS = 80

/**
 * Saved results of one skill (CLAUDE.md §5.9): loads the results of every exercise set of the skill and saves an
 * attempt when a set is finished (counted in the streak and the monthly chart).
 * - byExercise[key]: { attempts, bestCorrect, bestTotal, ... } once the set was done at least once.
 * - track(): saves a set made of several questions once each time it becomes finished; reset() starts a new attempt
 *   (individual retries after that do not save it again, so the chart does not count the whole set twice).
 */
export function useSkillResults(skill, lang = 'en') {
  const byExercise = reactive({})
  const saveError = ref('')

  skillsApi.results(skill, lang)
    .then((list) => list.forEach((r) => { byExercise[r.exercise] = r }))
    .catch(() => {}) // the page still works; marks are just not shown

  async function save({ level = null, exercise, correct, total }) {
    if (!total) return
    saveError.value = ''
    try {
      byExercise[exercise] = await skillsApi.save({ skill, level, exercise, correct, total }, lang)
    } catch (e) {
      saveError.value = getErrorMessage(e)
    }
  }

  /**
   * Getters: exercise key, level, finished?, { correct, total }.
   * keepOnSwitch: the page keeps the answers of a set when switching level (Speaking), so coming back to a finished
   * set must not save it again; otherwise the answers are cleared on switch and a new attempt starts.
   */
  function track({ exercise, level, complete, score, keepOnSwitch = false }) {
    const saved = new Set() // exercise keys saved in the current attempt
    if (!keepOnSwitch) watch(exercise, () => saved.clear())
    watch(complete, (done) => {
      const key = exercise()
      if (done && !saved.has(key)) {
        saved.add(key)
        save({ level: level(), exercise: key, ...score() })
      }
    })
    return { reset: () => saved.delete(exercise()) }
  }

  return { byExercise, saveError, save, track }
}
