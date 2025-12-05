"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const taskController_1 = require("../controllers/taskController");
const validation_1 = require("../middleware/validation");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const taskController = new taskController_1.TaskController();
router.use(auth_1.authenticate);
router.post('/', validation_1.validateTask, taskController.createTask);
router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTask);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.post('/:id/assign', validation_1.validateAssignTask, taskController.assignTask);
router.post('/:id/unassign', validation_1.validateAssignTask, taskController.unassignTask);
exports.default = router;
//# sourceMappingURL=taskRoutes.js.map