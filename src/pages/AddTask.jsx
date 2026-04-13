import { useState, useContext } from 'react'
import { TaskContext } from '../context/TaskContext'
import { useNavigate } from 'react-router-dom'

function AddTask() {
  const [title, setTitle] = useState('')
  const { addTask } = useContext(TaskContext)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim()) return

    addTask({
      id: Date.now(),
      title
    })

    navigate('/')
  }

  return (
    <div className="container">
  <h1>Nova Tarefa</h1>

  <form onSubmit={handleSubmit}>
    <input
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      placeholder="Digite a tarefa..."
    />

    <button className="add-btn" type="submit">
      Salvar
    </button>
  </form>
</div>
  )
}

export default AddTask