import { ref, watch } from 'vue'

const KEY = 'wtpw_scale_mode'

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw === 'linear' || raw === 'log' || raw === 'rank') return raw
    return 'log'
  } catch {
    return 'log'
  }
}

const scaleMode = ref(load())

watch(scaleMode, (v) => {
  localStorage.setItem(KEY, v)
})

export function useScaleMode() {
  function toggleScaleMode() {
    scaleMode.value = scaleMode.value === 'log' ? 'linear' : scaleMode.value === 'linear' ? 'rank' : 'log'
  }

  function setScaleMode(mode) {
    if (mode === 'linear' || mode === 'log' || mode === 'rank') {
      scaleMode.value = mode
    }
  }

  return { scaleMode, toggleScaleMode, setScaleMode }
}
