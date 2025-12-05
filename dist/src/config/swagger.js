"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerDocument = void 0;
exports.swaggerDocument = {
    openapi: '3.0.0',
    info: {
        title: 'Task Management API',
        version: '1.0.0',
        description: 'A RESTful API for managing tasks and users with authentication',
        contact: {
            name: 'API Support',
            email: 'support@taskapi.com',
        },
        license: {
            name: 'MIT',
            url: 'https://opensource.org/licenses/MIT',
        },
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Development server',
        },
    ],
    tags: [
        { name: 'Users', description: 'User management and authentication' },
        { name: 'Tasks', description: 'Task management operations' },
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'Enter JWT token in format: Bearer <token>',
            },
        },
        schemas: {
            User: {
                type: 'object',
                properties: {
                    id: { type: 'integer', example: 1 },
                    email: { type: 'string', format: 'email', example: 'user@example.com' },
                    full_name: { type: 'string', example: 'John Rey' },
                    created_at: { type: 'string', format: 'date-time' },
                },
            },
            Task: {
                type: 'object',
                properties: {
                    id: { type: 'integer', example: 1 },
                    title: { type: 'string', example: 'Complete documentation' },
                    description: { type: 'string', example: 'Write API docs' },
                    status: {
                        type: 'string',
                        enum: ['pending', 'in_progress', 'completed', 'cancelled'],
                        example: 'pending',
                    },
                    priority: {
                        type: 'string',
                        enum: ['low', 'medium', 'high', 'urgent'],
                        example: 'high',
                    },
                    due_date: { type: 'string', format: 'date-time' },
                    created_by: { type: 'integer' },
                    created_at: { type: 'string', format: 'date-time' },
                    updated_at: { type: 'string', format: 'date-time' },
                },
            },
            Error: {
                type: 'object',
                properties: {
                    success: { type: 'boolean', example: false },
                    error: { type: 'string', example: 'Error message' },
                },
            },
        },
    },
    paths: {
        '/api/users/register': {
            post: {
                tags: ['Users'],
                summary: 'Register a new user',
                description: 'Create a new user account with email and password',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['email', 'password', 'full_name'],
                                properties: {
                                    email: {
                                        type: 'string',
                                        format: 'email',
                                        example: 'user@example.com',
                                    },
                                    password: {
                                        type: 'string',
                                        minLength: 8,
                                        example: 'password123',
                                    },
                                    full_name: {
                                        type: 'string',
                                        minLength: 2,
                                        example: 'John Rey',
                                    },
                                },
                            },
                        },
                    },
                },
                responses: {
                    '201': {
                        description: 'User created successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: { $ref: '#/components/schemas/User' },
                                    },
                                },
                            },
                        },
                    },
                    '400': {
                        description: 'Validation error or user already exists',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Error' },
                            },
                        },
                    },
                },
            },
        },
        '/api/users/login': {
            post: {
                tags: ['Users'],
                summary: 'Login user',
                description: 'Authenticate user and receive JWT token',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['email', 'password'],
                                properties: {
                                    email: { type: 'string', format: 'email', example: 'user@example.com' },
                                    password: { type: 'string', example: 'password123' },
                                },
                            },
                        },
                    },
                },
                responses: {
                    '200': {
                        description: 'Login successful',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: {
                                            type: 'object',
                                            properties: {
                                                user: { $ref: '#/components/schemas/User' },
                                                token: {
                                                    type: 'string',
                                                    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    '401': {
                        description: 'Invalid credentials',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Error' },
                            },
                        },
                    },
                },
            },
        },
        '/api/users/profile': {
            get: {
                tags: ['Users'],
                summary: 'Get user profile',
                description: 'Get authenticated user profile information',
                security: [{ bearerAuth: [] }],
                responses: {
                    '200': {
                        description: 'Profile retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: { $ref: '#/components/schemas/User' },
                                    },
                                },
                            },
                        },
                    },
                    '401': {
                        description: 'Authentication required',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Error' },
                            },
                        },
                    },
                },
            },
            put: {
                tags: ['Users'],
                summary: 'Update user profile',
                description: 'Update authenticated user profile information',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    email: {
                                        type: 'string',
                                        format: 'email',
                                        example: 'newemail@example.com',
                                    },
                                    full_name: {
                                        type: 'string',
                                        minLength: 2,
                                        maxLength: 255,
                                        example: 'Jane Doe',
                                    },
                                },
                            },
                        },
                    },
                },
                responses: {
                    '200': {
                        description: 'Profile updated successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: { $ref: '#/components/schemas/User' },
                                    },
                                },
                            },
                        },
                    },
                    '400': {
                        description: 'Validation error or email already in use',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Error' },
                            },
                        },
                    },
                    '401': {
                        description: 'Authentication required',
                    },
                },
            },
        },
        '/api/users/change-password': {
            put: {
                tags: ['Users'],
                summary: 'Change password',
                description: 'Change authenticated user password',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['currentPassword', 'newPassword'],
                                properties: {
                                    currentPassword: {
                                        type: 'string',
                                        example: 'oldpassword123',
                                    },
                                    newPassword: {
                                        type: 'string',
                                        minLength: 8,
                                        example: 'newpassword123',
                                    },
                                },
                            },
                        },
                    },
                },
                responses: {
                    '200': {
                        description: 'Password changed successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        message: { type: 'string', example: 'Password changed successfully' },
                                    },
                                },
                            },
                        },
                    },
                    '400': {
                        description: 'Validation error',
                    },
                    '401': {
                        description: 'Authentication required or current password incorrect',
                    },
                },
            },
        },
        '/api/users': {
            get: {
                tags: ['Users'],
                summary: 'Get all users',
                description: 'Retrieve a list of all users',
                security: [{ bearerAuth: [] }],
                responses: {
                    '200': {
                        description: 'Users retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: {
                                            type: 'array',
                                            items: { $ref: '#/components/schemas/User' },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    '401': {
                        description: 'Authentication required',
                    },
                },
            },
        },
        '/api/users/{id}': {
            get: {
                tags: ['Users'],
                summary: 'Get user by ID',
                description: 'Retrieve a specific user by their ID',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'id',
                        in: 'path',
                        required: true,
                        description: 'User ID',
                        schema: { type: 'integer', example: 1 },
                    },
                ],
                responses: {
                    '200': {
                        description: 'User retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: { $ref: '#/components/schemas/User' },
                                    },
                                },
                            },
                        },
                    },
                    '401': { description: 'Authentication required' },
                    '404': { description: 'User not found' },
                },
            },
        },
        '/api/users/{id}/tasks': {
            get: {
                tags: ['Users'],
                summary: 'Get tasks by user ID',
                description: 'Retrieve all tasks created by or assigned to a specific user',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'id',
                        in: 'path',
                        required: true,
                        description: 'User ID',
                        schema: { type: 'integer', example: 1 },
                    },
                ],
                responses: {
                    '200': {
                        description: 'Tasks retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: {
                                            type: 'array',
                                            items: { $ref: '#/components/schemas/Task' },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    '401': { description: 'Authentication required' },
                },
            },
        },
        '/api/tasks': {
            post: {
                tags: ['Tasks'],
                summary: 'Create a new task',
                description: 'Create a new task for the authenticated user',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['title'],
                                properties: {
                                    title: {
                                        type: 'string',
                                        minLength: 3,
                                        maxLength: 255,
                                        example: 'Complete project documentation',
                                    },
                                    description: {
                                        type: 'string',
                                        maxLength: 1000,
                                        example: 'Write comprehensive API documentation',
                                    },
                                    status: {
                                        type: 'string',
                                        enum: ['pending', 'in_progress', 'completed', 'cancelled'],
                                        default: 'pending',
                                        example: 'pending',
                                    },
                                    priority: {
                                        type: 'string',
                                        enum: ['low', 'medium', 'high', 'urgent'],
                                        default: 'medium',
                                        example: 'high',
                                    },
                                    due_date: {
                                        type: 'string',
                                        format: 'date-time',
                                        example: '2025-12-31T23:59:59Z',
                                    },
                                },
                            },
                        },
                    },
                },
                responses: {
                    '201': {
                        description: 'Task created successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: { $ref: '#/components/schemas/Task' },
                                    },
                                },
                            },
                        },
                    },
                    '400': {
                        description: 'Validation error',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Error' },
                            },
                        },
                    },
                    '401': {
                        description: 'Authentication required',
                    },
                },
            },
            get: {
                tags: ['Tasks'],
                summary: 'Get all tasks',
                description: 'Retrieve all tasks for the authenticated user',
                security: [{ bearerAuth: [] }],
                responses: {
                    '200': {
                        description: 'Tasks retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: {
                                            type: 'array',
                                            items: { $ref: '#/components/schemas/Task' },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    '401': {
                        description: 'Authentication required',
                    },
                },
            },
        },
        '/api/tasks/{id}': {
            get: {
                tags: ['Tasks'],
                summary: 'Get task by ID',
                description: 'Retrieve a specific task by its ID',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'id',
                        in: 'path',
                        required: true,
                        description: 'Task ID',
                        schema: { type: 'integer', example: 1 },
                    },
                ],
                responses: {
                    '200': {
                        description: 'Task retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: { $ref: '#/components/schemas/Task' },
                                    },
                                },
                            },
                        },
                    },
                    '401': { description: 'Authentication required' },
                    '404': { description: 'Task not found' },
                },
            },
            put: {
                tags: ['Tasks'],
                summary: 'Update a task',
                description: 'Update an existing task',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'id',
                        in: 'path',
                        required: true,
                        description: 'Task ID',
                        schema: { type: 'integer', example: 1 },
                    },
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    title: { type: 'string', example: 'Updated task title' },
                                    description: { type: 'string', example: 'Updated description' },
                                    status: {
                                        type: 'string',
                                        enum: ['pending', 'in_progress', 'completed', 'cancelled'],
                                        example: 'in_progress',
                                    },
                                    priority: {
                                        type: 'string',
                                        enum: ['low', 'medium', 'high', 'urgent'],
                                        example: 'high',
                                    },
                                    due_date: {
                                        type: 'string',
                                        format: 'date-time',
                                        example: '2025-12-31T23:59:59Z',
                                    },
                                },
                            },
                        },
                    },
                },
                responses: {
                    '200': {
                        description: 'Task updated successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        data: { $ref: '#/components/schemas/Task' },
                                    },
                                },
                            },
                        },
                    },
                    '401': { description: 'Authentication required' },
                    '404': { description: 'Task not found' },
                },
            },
            delete: {
                tags: ['Tasks'],
                summary: 'Delete a task',
                description: 'Delete an existing task',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'id',
                        in: 'path',
                        required: true,
                        description: 'Task ID',
                        schema: { type: 'integer', example: 1 },
                    },
                ],
                responses: {
                    '204': { description: 'Task deleted successfully' },
                    '401': { description: 'Authentication required' },
                    '404': { description: 'Task not found' },
                },
            },
        },
        '/api/tasks/{id}/assign': {
            post: {
                tags: ['Tasks'],
                summary: 'Assign task to user',
                description: 'Assign an existing task to a specific user',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'id',
                        in: 'path',
                        required: true,
                        description: 'Task ID',
                        schema: { type: 'integer', example: 1 },
                    },
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['userId'],
                                properties: {
                                    userId: {
                                        type: 'integer',
                                        example: 2,
                                        description: 'ID of user to assign task to',
                                    },
                                },
                            },
                        },
                    },
                },
                responses: {
                    '200': {
                        description: 'Task assigned successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        message: { type: 'string', example: 'Task assigned successfully' },
                                    },
                                },
                            },
                        },
                    },
                    '401': { description: 'Authentication required' },
                    '404': { description: 'Task or user not found' },
                },
            },
        },
        '/api/tasks/{id}/unassign': {
            post: {
                tags: ['Tasks'],
                summary: 'Unassign task from user',
                description: 'Remove a user assignment from a task',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'id',
                        in: 'path',
                        required: true,
                        description: 'Task ID',
                        schema: { type: 'integer', example: 1 },
                    },
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['userId'],
                                properties: {
                                    userId: {
                                        type: 'integer',
                                        example: 2,
                                        description: 'ID of user to unassign task from',
                                    },
                                },
                            },
                        },
                    },
                },
                responses: {
                    '200': {
                        description: 'Task unassigned successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        success: { type: 'boolean', example: true },
                                        message: { type: 'string', example: 'Task unassigned successfully' },
                                    },
                                },
                            },
                        },
                    },
                    '401': { description: 'Authentication required' },
                    '404': { description: 'Task or assignment not found' },
                },
            },
        },
        '/health': {
            get: {
                tags: ['Health'],
                summary: 'Health check',
                description: 'Check API health status',
                responses: {
                    '200': {
                        description: 'API is healthy',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        status: { type: 'string', example: 'OK' },
                                        timestamp: { type: 'string', format: 'date-time' },
                                        uptime: { type: 'number', example: 123.45 },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
};
//# sourceMappingURL=swagger.js.map