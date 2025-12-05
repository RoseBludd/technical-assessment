"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAssignTask = exports.validateChangePassword = exports.validateUpdateProfile = exports.validateLogin = exports.validateUser = exports.validateTask = void 0;
const joi_1 = __importDefault(require("joi"));
const validateTask = (req, res, next) => {
    const schema = joi_1.default.object({
        title: joi_1.default.string().min(3).max(255).required(),
        description: joi_1.default.string().max(1000).optional(),
        status: joi_1.default.string().valid('pending', 'in_progress', 'completed', 'cancelled').optional(),
        priority: joi_1.default.string().valid('low', 'medium', 'high', 'urgent').optional(),
        due_date: joi_1.default.date().iso().optional(),
    });
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            error: error.details?.[0]?.message || error.message,
        });
    }
    next();
};
exports.validateTask = validateTask;
const validateUser = (req, res, next) => {
    const schema = joi_1.default.object({
        email: joi_1.default.string().email().required(),
        password: joi_1.default.string().min(8).required(),
        full_name: joi_1.default.string().min(2).max(255).required(),
    });
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            error: error.details?.[0]?.message || error.message,
        });
    }
    next();
};
exports.validateUser = validateUser;
const validateLogin = (req, res, next) => {
    const schema = joi_1.default.object({
        email: joi_1.default.string().email().required(),
        password: joi_1.default.string().required(),
    });
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            error: error.details?.[0]?.message || error.message,
        });
    }
    next();
};
exports.validateLogin = validateLogin;
const validateUpdateProfile = (req, res, next) => {
    const schema = joi_1.default.object({
        email: joi_1.default.string().email().optional(),
        full_name: joi_1.default.string().min(2).max(255).optional(),
    }).min(1);
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            error: error.details?.[0]?.message || error.message,
        });
    }
    next();
};
exports.validateUpdateProfile = validateUpdateProfile;
const validateChangePassword = (req, res, next) => {
    const schema = joi_1.default.object({
        currentPassword: joi_1.default.string().required(),
        newPassword: joi_1.default.string().min(8).required(),
    });
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            error: error.details?.[0]?.message || error.message,
        });
    }
    next();
};
exports.validateChangePassword = validateChangePassword;
const validateAssignTask = (req, res, next) => {
    const schema = joi_1.default.object({
        userId: joi_1.default.number().integer().positive().required(),
    });
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            error: error.details?.[0]?.message || error.message,
        });
    }
    next();
};
exports.validateAssignTask = validateAssignTask;
//# sourceMappingURL=validation.js.map