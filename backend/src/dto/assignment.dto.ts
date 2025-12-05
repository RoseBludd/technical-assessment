export class CreateAssignmentDto {
    taskId!: number;
    userId!: number;
}

export class UpdateAssignmentDto {
    completed?: boolean;
}
