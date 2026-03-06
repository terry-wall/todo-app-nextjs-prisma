import { TodoForm } from '@/components/TodoForm'
import { TodoList } from '@/components/TodoList'

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Add New Todo</h2>
        <TodoForm />
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Your Todos</h2>
        <TodoList />
      </div>
    </div>
  )
}
