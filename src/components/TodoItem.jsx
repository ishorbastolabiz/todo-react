import { useEffect, useRef, useState } from 'react'

// One row in the list. It shows the task, or a small form while editing.
function TodoItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState('') // the text being typed while editing
  const editButtonRef = useRef(null)
  const wasEditing = useRef(false)

  // When editing ends, put the keyboard back on the Edit button
  useEffect(() => {
    if (wasEditing.current && !isEditing) editButtonRef.current.focus()
    wasEditing.current = isEditing
  }, [isEditing])

  function startEditing() {
    setDraft(task.text)
    setIsEditing(true)
  }

  function handleSave(event) {
    event.preventDefault()
    const trimmedText = draft.trim()
    // If the box is blank, keep the old text
    if (trimmedText !== '') onEdit(task.id, trimmedText)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="task">
        <form
          className="edit-form"
          onSubmit={handleSave}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setIsEditing(false)
          }}
        >
          <input
            className="text-input"
            type="text"
            autoComplete="off"
            autoFocus
            aria-label={`Edit ${task.text}`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit" className="primary">
            Save
          </button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className={task.done ? 'task done' : 'task'}>
      {/* The label covers the text too, so tapping the text ticks the box */}
      <label className="task-label">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <span>{task.text}</span>
      </label>
      <button
        type="button"
        className="quiet"
        ref={editButtonRef}
        aria-label={`Edit ${task.text}`}
        onClick={startEditing}
      >
        Edit
      </button>
      <button
        type="button"
        className="quiet danger"
        aria-label={`Delete ${task.text}`}
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem
