import { prisma } from '@/lib/prisma'
import { TodoItem } from './TodoItem'

export async function TodoList() {
  const todos = await prisma.todo.findMany({
    orderBy: {
      createdAt: 'desc'
    }
  })

  if (todos.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        <p>No todos yet. Add one above to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
