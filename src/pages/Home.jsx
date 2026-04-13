import { useContext } from 'react'
import { TaskContext } from '../context/TaskContext'
import { Link } from 'react-router-dom'

function Home() {
  const { tasks, removeTask } = useContext(TaskContext)

  return (
    <div className="container">
  <h1>Tarefas</h1>

  <Link to="/add-task">
    <button className="add-btn">Adicionar</button>
  </Link>

  <ul>
    {tasks.map(task => (
      <li key={task.id}>
        {task.title}
        <button
          className="delete-btn"
          onClick={() => removeTask(task.id)}
        >
          Excluir
        </button>
      </li>
    ))}
  </ul>
</div>
  )
}

export default Home