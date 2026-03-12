import { useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'

export function useTimer() {
  const { state, dispatch } = useApp()
  const intervalRef = useRef(null)

  useEffect(() => {
    if (state.clock.status === 'working') {
      intervalRef.current = setInterval(() => {
        dispatch({ type: 'TICK' })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [state.clock.status, dispatch])

  const formatDuration = (seconds) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  return {
    workSeconds: state.clock.workSeconds,
    breakSeconds: state.clock.totalBreakSeconds,
    formatted: formatDuration(state.clock.workSeconds),
    breakFormatted: formatDuration(state.clock.totalBreakSeconds),
    isRunning: state.clock.status === 'working',
  }
}
