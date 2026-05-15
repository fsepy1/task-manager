import { useTasks } from '../contexts/TaskContext'

const TaskCard = ({ task }) => {
  const { updateStatus, deleteTask, isOverdue } = useTasks()
  const overdue = isOverdue(task.deadline)

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('ru-RU')
  }

  return (
    <div className={`task-card ${overdue && task.status !== 'done' ? 'overdue' : ''}`}>
      <div className="task-info">
        <div className="task-title">{task.title}</div>
        <div className={`task-deadline ${overdue && task.status !== 'done' ? 'overdue' : ''}`}>
          📅 Дедлайн: {formatDate(task.deadline)}
          {overdue && task.status !== 'done' && ' ⚠️ ПРОСРОЧЕНО'}
        </div>
      </div>
      <div className="task-status">
        <button 
          className={`status-btn todo`}
          onClick={() => updateStatus(task.id, 'todo')}
          style={{ opacity: task.status === 'todo' ? 1 : 0.5 }}
        >
          To Do
        </button>
        <button 
          className={`status-btn progress`}
          onClick={() => updateStatus(task.id, 'progress')}
          style={{ opacity: task.status === 'progress' ? 1 : 0.5 }}
        >
          In Progress
        </button>
        <button 
          className={`status-btn done`}
          onClick={() => updateStatus(task.id, 'done')}
          style={{ opacity: task.status === 'done' ? 1 : 0.5 }}
        >
          Done
        </button>
        <button className="delete-btn" onClick={() => deleteTask(task.id)}>
          🗑️
        </button>
      </div>
    </div>
  )
}

export default TaskCard