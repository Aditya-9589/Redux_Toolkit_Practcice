import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlice'

const Todos = () => {
    const todos = useSelector(state => state.todos.todos)
    const dispatch = useDispatch()

    return (
        <div className="mt-6 flex flex-col items-center">
            <h2 className="text-2xl font-bold mb-4">Todos</h2>

            <ul className="w-80 space-y-3">
                {todos.map(todo => (
                    <li
                        key={todo.id}
                        className="flex justify-between items-center bg-white rounded-lg shadow p-3 border"
                    >
                        <span>{todo.text}</span>

                        <button
                            onClick={() => dispatch(removeTodo(todo.id))}
                            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Todos
