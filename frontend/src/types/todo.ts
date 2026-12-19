export interface Todo {
    _id: string;
    title: string;
    description: string;
    completed: string;
    createdAt: string;
    updatedAt: string;
}

export interface TodoResponse {
    success: boolean;
    count: number;
    data: Todo[];
}

export interface createTodoInput {
    title: string;
    description: string;
}

export interface CreateTodoResponse {
    success: boolean;
    message: string;
    data: Todo;
}