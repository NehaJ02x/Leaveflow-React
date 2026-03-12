import { createContext, useContext, useReducer, useCallback } from 'react'

const AppContext = createContext(null)

const initialState = {
  // User
  user: {
    name: 'Neha Jha',
    role: 'Software Developer Intern',
    email: 'neha.jha@ralakde.com',
    phone: '+91 98765 43210',
    department: 'Engineering',
    location: 'Ralakde Automation, India',
    joinedDate: 'Jan 2026',
    avatar: null,
  },

  // Clock state
  clock: {
    status: 'offline', // 'working' | 'break' | 'offline'
    clockInTime: null,
    clockOutTime: null,
    breakStartTime: null,
    totalBreakSeconds: 0,
    workSeconds: 0,
  },

  // Attendance
  attendance: {
    monthly: {
      present: 22,
      absent: 2,
      leave: 3,
      total: 27,
    },
    history: [
      { month: 'Oct', present: 21, absent: 2, leave: 2, total: 25 },
      { month: 'Nov', present: 20, absent: 1, leave: 3, total: 24 },
      { month: 'Dec', present: 19, absent: 3, leave: 1, total: 23 },
      { month: 'Jan', present: 23, absent: 1, leave: 1, total: 25 },
      { month: 'Feb', present: 20, absent: 2, leave: 1, total: 23 },
      { month: 'Mar', present: 22, absent: 2, leave: 3, total: 27 },
    ],
  },

  // Leave requests
  leaveRequests: [
    { id: 1, type: 'Casual Leave', from: '2026-03-05', to: '2026-03-06', reason: 'Personal work', status: 'approved' },
    { id: 2, type: 'Sick Leave', from: '2026-02-20', to: '2026-02-20', reason: 'Fever', status: 'approved' },
  ],

  // Leave balance
  leaveBalance: {
    casual: { total: 12, used: 4, remaining: 8 },
    sick: { total: 10, used: 2, remaining: 8 },
    earned: { total: 15, used: 0, remaining: 15 },
  },

  // Team
  team: [
    { name: 'Rahul Verma', status: 'present', role: 'Frontend Developer' },
    { name: 'Priya Singh', status: 'leave', role: 'UI Designer' },
    { name: 'Amit Patel', status: 'present', role: 'Backend Developer' },
    { name: 'Sneha Gupta', status: 'present', role: 'QA Engineer' },
    { name: 'Vikram Das', status: 'wfh', role: 'DevOps Engineer' },
  ],

  // Notifications / toasts
  toasts: [],

  // UI
  darkMode: false,
  loading: false,
}

function appReducer(state, action) {
  switch (action.type) {
    case 'CLOCK_IN':
      return {
        ...state,
        clock: {
          ...state.clock,
          status: 'working',
          clockInTime: new Date().toISOString(),
          clockOutTime: null,
          workSeconds: 0,
          totalBreakSeconds: 0,
          breakStartTime: null,
        },
      }

    case 'CLOCK_OUT':
      return {
        ...state,
        clock: {
          ...state.clock,
          status: 'offline',
          clockOutTime: new Date().toISOString(),
          breakStartTime: null,
        },
      }

    case 'START_BREAK':
      return {
        ...state,
        clock: {
          ...state.clock,
          status: 'break',
          breakStartTime: new Date().toISOString(),
        },
      }

    case 'END_BREAK': {
      const breakDuration = state.clock.breakStartTime
        ? Math.floor((Date.now() - new Date(state.clock.breakStartTime).getTime()) / 1000)
        : 0
      return {
        ...state,
        clock: {
          ...state.clock,
          status: 'working',
          breakStartTime: null,
          totalBreakSeconds: state.clock.totalBreakSeconds + breakDuration,
        },
      }
    }

    case 'TICK':
      if (state.clock.status !== 'working') return state
      return {
        ...state,
        clock: {
          ...state.clock,
          workSeconds: state.clock.workSeconds + 1,
        },
      }

    case 'ADD_LEAVE_REQUEST':
      return {
        ...state,
        leaveRequests: [
          ...state.leaveRequests,
          { ...action.payload, id: Date.now(), status: 'pending' },
        ],
      }

    case 'ADD_TOAST': {
      const toast = { id: Date.now(), ...action.payload }
      return { ...state, toasts: [...state.toasts, toast] }
    }

    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter(t => t.id !== action.payload),
      }

    case 'TOGGLE_DARK_MODE': {
      const newMode = !state.darkMode
      document.documentElement.setAttribute('data-theme', newMode ? 'dark' : 'light')
      return { ...state, darkMode: newMode }
    }

    case 'SET_LOADING':
      return { ...state, loading: action.payload }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const notify = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random()
    dispatch({ type: 'ADD_TOAST', payload: { id, message, type } })
    setTimeout(() => dispatch({ type: 'REMOVE_TOAST', payload: id }), 3500)
  }, [])

  return (
    <AppContext.Provider value={{ state, dispatch, notify }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
