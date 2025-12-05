"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
const taskService_1 = require("../services/taskService");
const taskService = new taskService_1.TaskService();
class TaskController {
    async createTask(req, res, next) {
        try {
            const task = await taskService.createTask(req.body, req.userId);
            res.status(201).json({
                success: true,
                data: task,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getTasks(req, res, next) {
        try {
            const tasks = await taskService.getAllTasks(req.userId);
            res.json({
                success: true,
                data: tasks,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getTask(req, res, next) {
        try {
            const task = await taskService.getTaskById(parseInt(req.params.id, 10), req.userId);
            res.json({
                success: true,
                data: task,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async updateTask(req, res, next) {
        try {
            const task = await taskService.updateTask(parseInt(req.params.id, 10), req.body, req.userId);
            res.json({
                success: true,
                data: task,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async deleteTask(req, res, next) {
        try {
            await taskService.deleteTask(parseInt(req.params.id, 10), req.userId);
            res.status(204).send();
        }
        catch (error) {
            next(error);
        }
    }
    async assignTask(req, res, next) {
        try {
            const { userId } = req.body;
            await taskService.assignTask(parseInt(req.params.id, 10), userId, req.userId);
            res.json({
                success: true,
                message: 'Task assigned successfully',
            });
        }
        catch (error) {
            next(error);
        }
    }
    async unassignTask(req, res, next) {
        try {
            const { userId } = req.body;
            await taskService.unassignTask(parseInt(req.params.id, 10), userId, req.userId);
            res.json({
                success: true,
                message: 'Task unassigned successfully',
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getTasksByUserId(req, res, next) {
        try {
            const userId = parseInt(req.params.id, 10);
            const tasks = await taskService.getTasksByUserId(userId);
            res.json({
                success: true,
                data: tasks,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.TaskController = TaskController;
//# sourceMappingURL=taskController.js.map