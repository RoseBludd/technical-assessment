import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

export const validateTask = (req: Request, res: Response, next: NextFunction) => {
  const schema = Joi.object({
    title: Joi.string().min(3).max(255).required(),
    description: Joi.string().max(1000).optional(),
    status: Joi.string().valid('pending', 'in_progress', 'completed', 'cancelled').optional(),
    priority: Joi.string().valid('low', 'medium', 'high', 'urgent').optional(),
    due_date: Joi.date().iso().optional(),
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

export const validateUser = (req: Request, res: Response, next: NextFunction) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    full_name: Joi.string().min(2).max(255).required(),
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

export const validateLogin = (req: Request, res: Response, next: NextFunction) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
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

export const validateUpdateProfile = (req: Request, res: Response, next: NextFunction) => {
  const schema = Joi.object({
    email: Joi.string().email().optional(),
    full_name: Joi.string().min(2).max(255).optional(),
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

export const validateChangePassword = (req: Request, res: Response, next: NextFunction) => {
  const schema = Joi.object({
    currentPassword: Joi.string().required(),
    newPassword: Joi.string().min(8).required(),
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

export const validateAssignTask = (req: Request, res: Response, next: NextFunction) => {
  const schema = Joi.object({
    userId: Joi.number().integer().positive().required(),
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