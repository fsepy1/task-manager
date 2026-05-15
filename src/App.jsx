import { TaskProvider } from './contexts/TaskContext'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Filter from './components/Filter'
import './index.css'

const CurrentDate = () => {
  const date = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  return <div className="current-date">📅 {date}</div>
}

function App() {
  return (
    <TaskProvider>
      <div className="app">
        <h1>✅ Менеджер задач</h1>
        <CurrentDate />
        <TaskForm />
        <Filter />
        <TaskList />
      </div>
    </TaskProvider>
  )
}

export default App