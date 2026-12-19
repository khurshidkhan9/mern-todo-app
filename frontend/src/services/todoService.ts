import  axios  from "axios";
import type { 
    TodoResponse,
    createTodoInput,
    CreateTodoResponse

} from "../types/todo";

const API_URL = "http://localhost:5000/api/todos";

export const getTodos = async (): Promise<TodoResponse> => {
    const response = await axios.get<TodoResponse>(API_URL);

    return response.data;
}


// create todo
export const createTodo = async (
    todoData: createTodoInput
): Promise<CreateTodoResponse> => {
    const response = await axios.post<CreateTodoResponse>(
        API_URL,
        todoData
    );
    return response.data;
}
