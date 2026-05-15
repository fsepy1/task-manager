import { useTasks } from '../contexts/TaskContext'

const Filter = () => {
  const { filter, setFilter } = useTasks()

  const filters = [
    { value: 'all', label: 'Все' },
    { value: 'todo', label: '📋 To Do' },
    { value: 'progress', label: '⚡ In Progress' },
    { value: 'done', label: '✅ Done' }
  ]

  return (
    <div className="filter-container">
      {filters.map(f => (
        <button
          key={f.value}
          className={`filter-btn ${filter === f.value ? 'active' : ''}`}
          onClick={() => setFilter(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}

export default Filter