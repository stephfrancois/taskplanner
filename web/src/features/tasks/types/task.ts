export type Priority = "low" | "medium" | "high";

export interface Subtask{
    id: string;
    title:string;
    completed: boolean;
}

export interface Task{
    id:string;
    title: string;
    description?: string;
    dueDate?:string;
    priority:Priority;
    completed:boolean;
    subtasks: Subtask[];
    createdAt:string;
}

export type CreateTaskInput = Omit<Task, "id"|"createdAt"|"completed"|"subtasks"> & {
    subtasks?: string[];
}