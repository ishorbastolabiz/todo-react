// The count of tasks left and the "Clear completed" button
function TodoFooter({ tasksLeft, hasCompleted, onClearCompleted }) {
  return (
    <div className="footer">
      <p role="status">
        {tasksLeft} {tasksLeft === 1 ? 'task' : 'tasks'} left
      </p>
      {hasCompleted && (
        <button type="button" className="quiet" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </div>
  )
}

export default TodoFooter
