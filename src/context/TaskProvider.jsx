import { useState, useEffect } from 'react'
import { TaskContext } from './TaskContext'

export const TaskProvider = ({ children }) => {

  const [tasks, setTasks] = useState(() => {
  try {
    const stored = localStorage.getItem('tasks')
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Erro ao carregar tasks:', error)
    return []
  }
})

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task) => {
    setTasks(prev => [...prev, task])
  }

  const removeTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const editTask = (updatedTask) => {
    setTasks(prev =>
      prev.map(t => (t.id === updatedTask.id ? updatedTask : t))
    )
  }

  return (
    <TaskContext.Provider value={{ tasks, addTask, removeTask, editTask }}>
      {children}
    </TaskContext.Provider>
  )
}