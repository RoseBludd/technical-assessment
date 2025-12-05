import { AppDataSource } from "../config/ormconfig";
import { Assignment } from "../model/assignment.entity";
import { Task } from "../model/task.entity";
import { User } from "../model/user.entity";

export class AssignmentService {
    private assignmentRepo = AppDataSource.getRepository(Assignment);
    private taskRepo = AppDataSource.getRepository(Task);
    private userRepo = AppDataSource.getRepository(User);

    async createAssignment(taskId: number, userId: number) {
        const task = await this.taskRepo.findOne({ where: { id: taskId } });
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!task || !user) throw new Error("Task or User not found");

        const assignment = this.assignmentRepo.create({ task, user });
        return this.assignmentRepo.save(assignment);
    }

    async getAssignments() {
        return this.assignmentRepo.find({ relations: ["task", "user"] });
    }

    async getAssignment(id: number) {
        return this.assignmentRepo.findOne({ where: { id }, relations: ["task", "user"] });
    }

    async updateAssignment(id: number, data: Partial<Assignment>) {
        await this.assignmentRepo.update(id, data);
        return this.getAssignment(id);
    }

    async deleteAssignment(id: number) {
        return this.assignmentRepo.delete(id);
    }
}
