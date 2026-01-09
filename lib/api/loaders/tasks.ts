import { CreateTaskDto, Task } from "@/types/task";
import { apiClient } from "../client";

export async function createTask(data: CreateTaskDto): Promise<Task> {
  const response = await apiClient.post<Task>("/tasks/create", data);
  return response.data;
}

export async function getTasks(): Promise<Task[]> {
  const response = await apiClient.get<Task[]>("/tasks/all");
  return response.data;
}
