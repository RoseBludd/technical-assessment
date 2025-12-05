export interface Task {
    id: number;
    title: string;
    description?: string;
    status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
    priority: 'low' | 'medium' | 'high' | 'urgent';
    due_date?: Date;
    created_by?: number;
    created_at: Date;
    updated_at: Date;
}
export interface CreateTaskDTO {
    title: string;
    description?: string;
    status?: string;
    priority?: string;
    due_date?: Date;
}
export interface UpdateTaskDTO {
    title?: string;
    description?: string;
    status?: string;
    priority?: string;
    due_date?: Date;
}
//# sourceMappingURL=Task.d.ts.map