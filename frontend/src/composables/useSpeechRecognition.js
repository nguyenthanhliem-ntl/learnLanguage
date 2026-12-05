import { onBeforeUnmount, ref } from 'vue'

const Recognition = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null

/**
 * Listens to the microphone with the Web Speech API (Chrome / Edge / Safari; not Firefox) and returns what was said.
 * The microphone only works on https or localhost. {@code supported = false} when the browser has no recognition.
 *
 * error: null | 'not-allowed' (microphone blocked) | 'no-speech' | 'network' | other error codes of the API.
 */
export function useSpeechRecognition({ lang = 'en-US' } = {}) {
  const supported = !!Recognition
  const listening = ref(false)
  const interim = ref('') // live text while speaking
  const error = ref(null)
  let recognition = null

  /** Starts listening; resolves with the alternatives heard (best first), or [] when nothing was recognized. */
  function listen() {
    if (!supported) return Promise.resolve([])
    stop()
    error.value = null
    interim.value = ''
    return new Promise((resolve) => {
      let results = []
      recognition = new Recognition()
      recognition.lang = lang
      recognition.interimResults = true
      recognition.maxAlternatives = 3
      recognition.continuous = false
      recognition.onresult = (e) => {
        const last = e.results[e.results.length - 1]
        if (last.isFinal) {
          results = Array.from(last).map((alt) => alt.transcript)
          interim.value = results[0] ?? ''
        } else {
          interim.value = Array.from(e.results).map((r) => r[0].transcript).join(' ')
        }
      }
      recognition.onerror = (e) => {
        // 'aborted' happens when we stop it ourselves
        if (e.error !== 'aborted') error.value = e.error
      }
      recognition.onend = () => {
        listening.value = false
        recognition = null
        // Some browsers end without a final result: keep the last interim text
        if (!results.length && interim.value) results = [interim.value]
        resolve(results)
      }
      try {
        recognition.start()
        listening.value = true
      } catch {
        error.value = 'start'
        listening.value = false
        resolve([])
      }
    })
  }

  function stop() {
    if (recognition) recognition.stop()
  }

  onBeforeUnmount(() => {
    if (recognition) recognition.abort()
  })

  return { supported, listening, interim, error, listen, stop }
}
