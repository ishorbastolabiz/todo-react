import { useRef, useState } from 'react'

// The text box and Add button
function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const inputRef = useRef(null) // lets us reach the real text box on the page

  function handleSubmit(event) {
    event.preventDefault() // stop the form from reloading the page

    const trimmedText = text.trim()
    if (trimmedText !== '') onAdd(trimmedText)

    // Empty the box and stay in it, ready for the next task
    setText('')
    inputRef.current.focus()
  }

  return (
    <form onSubmit={handleSubmit}>
      <label className="field-label" htmlFor="new-task">
        New task
      </label>
      <div className="add-row">
        <input
          id="new-task"
          className="text-input"
          type="text"
          autoComplete="off"
          ref={inputRef}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit" className="primary">
          Add
        </button>
      </div>
    </form>
  )
}

export default TodoForm
