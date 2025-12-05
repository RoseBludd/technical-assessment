import { Request, Response } from "express";
import { AssignmentService } from "../services/assignment.service";

const assignmentService = new AssignmentService();

export class AssignmentController {
    static async create(req: Request, res: Response) {
        try {
            const { taskId, userId } = req.body;
            const assignment = await assignmentService.createAssignment(taskId, userId);
            return res.status(201).json(assignment);
        } catch (err: any) {
            return res.status(400).json({ message: err.message });
        }
    }

    static async findAll(req: Request, res: Response) {
        const assignments = await assignmentService.getAssignments();
        return res.json(assignments);
    }

    static async findOne(req: Request, res: Response) {
        const assignment = await assignmentService.getAssignment(+req.params.id);
        if (!assignment) return res.status(404).json({ message: "Not found" });
        return res.json(assignment);
    }

    static async update(req: Request, res: Response) {
        const assignment = await assignmentService.updateAssignment(+req.params.id, req.body);
        return res.json(assignment);
    }

    static async remove(req: Request, res: Response) {
        await assignmentService.deleteAssignment(+req.params.id);
        return res.json({ message: "Deleted" });
    }
}
