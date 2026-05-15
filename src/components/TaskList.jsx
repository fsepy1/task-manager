import { useTasks } from '../contexts/TaskContext'
import TaskCard from './TaskCard'

const TaskList = () => {
  const { tasks } = useTasks()

  if (tasks.length === 0) {
    return <div className="empty">📭 Нет задач. Добавьте первую!</div>
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  )
}

export default TaskList