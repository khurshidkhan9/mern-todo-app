import {useState} from "react";
import { createTodo } from "../services/todoService";
import type { Todo } from "../types/todo";

interface TodoFormProps {
    onTodoCreated: (todo: Todo) => void;
}

function TodoForm({ onTodoCreated }: TodoFormProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if(!title.trim()) {
            setError("Title is required");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await createTodo({
                title: title.trim(),
                description: description.trim()
            });

            onTodoCreated ( response.data );

            setTitle("");
            setDescription("");

        
        } catch (error) {
            setError("Failed to create Todo");
            console.error(error);
        }finally {
            setLoading(false);
        }
    };

    return (
        <form action="" className="todo-form" onSubmit={handleSubmit}>
            <input 
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)} />

            <textarea name="" id=""
            placeholder="Description (Optional"
            value={description}
            onChange={(e) => setDescription(e.target.value)}></textarea>

            {error && <p className="error">{error}</p>}

            <button type="submit" disabled={loading}>
                {loading ? "Adding..." : "+ Add Todo"}
            </button>
        </form>
    )
}

export default TodoForm;