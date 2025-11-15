
import { useState, useEffect } from 'react'
import { supabase } from './util/supabase'

function App() {
  const [todos, setTodos] = useState([])

  useEffect(() => {
    async function getTodos() {
      console.log('Fetching from ctp table...')
      const { data: todos, error, status, statusText } = await supabase.from('ctp').select('*')
      
      console.log('Data:', todos)
      console.log('Error:', error)
      console.log('Status:', status, statusText)

      if (error) {
        console.error('Supabase Error Details:', error.message, error.details)
      }

      if (todos && todos.length > 0) {
        setTodos(todos)
      }
    }

    getTodos()
  }, [])

  return (
    <div>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.deputado} - Licenciado: {todo.licenciado ? 'Sim' : 'Não'}
        </li>
      ))}
    </div>
  )
}
export default App
