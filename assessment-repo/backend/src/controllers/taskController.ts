import prisma from "../services/prisma";
import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/auth";

export async function createTask(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const { title, description, assigneeId } = req.body;
    const creatorId = req.user?.id;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        creatorId: creatorId!,
        assigneeId: assigneeId || null,
      },
      include: { creator: true, assignee: true },
    });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
}

export async function getTasks(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const tasks = await prisma.task.findMany({
      include: { creator: true, assignee: true },
    });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
}

export async function getTaskById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;
    const task = await prisma.task.findUnique({
      where: { id: parseInt(id) },
      include: { creator: true, assignee: true },
    });

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    next(err);
  }
}

export async function updateTask(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;
    const { title, description, status, assigneeId } = req.body;

    const task = await prisma.task.findUnique({
      where: { id: parseInt(id) },
    });

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    // Check if user is the creator
    if (task.creatorId !== req.user?.id) {
      return res
        .status(403)
        .json({ error: "Not authorized to update this task" });
    }

    const updatedTask = await prisma.task.update({
      where: { id: parseInt(id) },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(status && { status }),
        ...(assigneeId !== undefined && { assigneeId }),
      },
      include: { creator: true, assignee: true },
    });

    res.json(updatedTask);
  } catch (err) {
    next(err);
  }
}

export async function deleteTask(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;

    const task = await prisma.task.findUnique({
      where: { id: parseInt(id) },
    });

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    // Check if user is the creator
    if (task.creatorId !== req.user?.id) {
      return res
        .status(403)
        .json({ error: "Not authorized to delete this task" });
    }

    await prisma.task.delete({
      where: { id: parseInt(id) },
    });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function assignTask(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;
    const { assigneeId } = req.body;

    const task = await prisma.task.findUnique({
      where: { id: parseInt(id) },
    });

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    // Check if user is the creator
    if (task.creatorId !== req.user?.id) {
      return res
        .status(403)
        .json({ error: "Not authorized to assign this task" });
    }

    // Verify assignee exists
    if (assigneeId) {
      const assignee = await prisma.user.findUnique({
        where: { id: assigneeId },
      });

      if (!assignee) {
        return res.status(404).json({ error: "Assignee not found" });
      }
    }

    const updatedTask = await prisma.task.update({
      where: { id: parseInt(id) },
      data: { assigneeId: assigneeId || null },
      include: { creator: true, assignee: true },
    });

    res.json(updatedTask);
  } catch (err) {
    next(err);
  }
}
