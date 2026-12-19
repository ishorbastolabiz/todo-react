import { useEffect, useState } from 'react'
import FilterBar from './components/FilterBar.jsx'
import TodoFooter from './components/TodoFooter.jsx'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'

// The name our tasks are saved under in the browser
const STORAGE_KEY = 'todo-react-tasks'

function loadTasks() {
  // If the saved text is missing or broken, start with an empty list
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(savedTasks)) return []
    return savedTasks.filter((task) => task?.id && typeof task.text === 'string')
  } catch {
    return []
  }
}

function saveTasks(tasks) {
  // Saving can fail if the browser blocks storage. The app still works,
  // but the tasks won't be there after a refresh.
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.warn('Could not save tasks', error)
  }
}

function createId() {
  // randomUUID is missing on plain http:// pages, such as when you open the
  // dev server on your phone, so we build our own id there
  if (crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function App() {
  // State is data React watches. When it changes, React redraws the page.
  const [tasks, setTasks] = useState(loadTasks)
  const [filter, setFilter] = useState('all')

  // Runs after every change to "tasks"
  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  // In React we don't change the old list. We make a new one each time.
  function addTask(text) {
    setTasks((tasks) => [...tasks, { id: createId(), text, done: false }])

    // The Done view would hide a new task, so switch to All
    if (filter === 'done') setFilter('all')
  }

  function toggleTask(id) {
    setTasks((tasks) =>
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  function editTask(id, text) {
    setTasks((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, text } : task)),
    )
  }

  function deleteTask(id) {
    setTasks((tasks) => tasks.filter((task) => task.id !== id))
  }

  function clearCompleted() {
    setTasks((tasks) => tasks.filter((task) => !task.done))
  }

  // These are worked out from the state, so they are always up to date
  const tasksLeft = tasks.filter((task) => !task.done).length
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.done
    if (filter === 'done') return task.done
    return true
  })

  let emptyMessage = ''
  if (tasks.length === 0) {
    emptyMessage = 'No tasks yet. Add your first one above.'
  } else if (visibleTasks.length === 0) {
    emptyMessage = `No ${filter} tasks.`
  }

  return (
    <main className="card">
      <h1>To-Do List</h1>
      <TodoForm onAdd={addTask} />
      <FilterBar filter={filter} onFilterChange={setFilter} />
      <TodoList
        tasks={visibleTasks}
        emptyMessage={emptyMessage}
        onToggle={toggleTask}
        onEdit={editTask}
        onDelete={deleteTask}
      />
      <TodoFooter
        tasksLeft={tasksLeft}
        hasCompleted={tasksLeft < tasks.length}
        onClearCompleted={clearCompleted}
      />
    </main>
  )
}

export default App
