import TodoItem from './TodoItem.jsx'

// Draws one TodoItem for each task, or a message if there are none
function TodoList({ tasks, emptyMessage, onToggle, onEdit, onDelete }) {
  return (
    <>
      <ul className="task-list">
        {/* The key helps React tell the rows apart when the list changes */}
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
      {/* role="status" makes screen readers read out changes to this text */}
      <p className="empty-message" role="status">
        {emptyMessage}
      </p>
    </>
  )
}

export default TodoList
