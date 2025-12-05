import { z } from 'zod';

export const createAssignmentSchema = z.object({
  body: z.object({
    taskId: z.string().uuid('Invalid task ID'),
    userId: z.string().uuid('Invalid user ID'),
    status: z.enum(['ASSIGNED', 'ACCEPTED', 'DECLINED', 'COMPLETED']).optional(),
  }),
});

export const updateAssignmentSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid assignment ID'),
  }),
  body: z.object({
    status: z.enum(['ASSIGNED', 'ACCEPTED', 'DECLINED', 'COMPLETED']),
  }),
});

export const getAssignmentSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid assignment ID'),
  }),
});

export const deleteAssignmentSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid assignment ID'),
  }),
});

export const getAssignmentsSchema = z.object({
  query: z.object({
    taskId: z.string().uuid().optional(),
    userId: z.string().uuid().optional(),
    status: z.enum(['ASSIGNED', 'ACCEPTED', 'DECLINED', 'COMPLETED']).optional(),
  }),
});

