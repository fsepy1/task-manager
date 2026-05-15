import { createContext, useState, useContext, useEffect } from 'react'

const TaskContext = createContext()

export const useTasks = () => useContext(TaskContext)

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  const addTask = (title, deadline) => {
    if (!title.trim()) return
    setTasks([...tasks, {
      id: Date.now(),
      title: title.trim(),
      deadline,
      status: 'todo'
    }])
  }

  const updateStatus = (id, newStatus) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status: newStatus } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const isOverdue = (deadline) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const deadlineDate = new Date(deadline)
    deadlineDate.setHours(0, 0, 0, 0)
    return deadlineDate < today
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true
    return task.status === filter
  })

  return (
    <TaskContext.Provider value={{
      tasks: filteredTasks,
      filter,
      setFilter,
      addTask,
      updateStatus,
      deleteTask,
      isOverdue
    }}>
      {children}
    </TaskContext.Provider>
  )
}