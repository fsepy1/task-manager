import { useState } from 'react'
import { useTasks } from '../contexts/TaskContext'

const TaskForm = () => {
  const { addTask } = useTasks()
  const [title, setTitle] = useState('')
  const [deadline, setDeadline] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title || !deadline) {
      alert('Заполните все поля')
      return
    }
    addTask(title, deadline)
    setTitle('')
    setDeadline('')
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Название задачи..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="date"
        value={deadline}
        min={today}
        onChange={(e) => setDeadline(e.target.value)}
      />
      <button type="submit">➕ Добавить</button>
    </form>
  )
}

export default TaskForm