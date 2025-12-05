import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Task Management API",
            version: "1.0.0",
            description: "API documentation for Task Management System",
        },
        servers: [{ url: "http://localhost:4000/api" }],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
            schemas: {
                CreateUserDto: {
                    type: "object",
                    required: ["email", "name", "password"],
                    properties: {
                        email: { type: "string", example: "john@example.com" },
                        name: { type: "string", example: "John Doe" },
                        password: { type: "string", example: "123456" },
                    },
                },
                UpdateUserDto: {
                    type: "object",
                    properties: {
                        email: { type: "string", example: "john@example.com" },
                        name: { type: "string", example: "John Doe" },
                        password: { type: "string", example: "123456" },
                    },
                },
                LoginDto: {
                    type: "object",
                    required: ["email", "password"],
                    properties: {
                        email: { type: "string", format: "email", example: "dominic@gmail.com" },
                        password: { type: "string", format: "password", example: "dominic" },
                    },
                },
                CreateTaskDto: {
                    type: "object",
                    required: ["title"],
                    properties: {
                        title: { type: "string", example: "New Task" },
                        description: { type: "string", example: "Task description" },
                    },
                },
                UpdateTaskDto: {
                    type: "object",
                    properties: {
                        title: { type: "string", example: "Updated Task" },
                        description: { type: "string", example: "Task description" },
                        completed: { type: "boolean", example: false },
                    },
                },
                CreateAssignmentDto: {
                    type: "object",
                    required: ["taskId", "userId"],
                    properties: {
                        taskId: { type: "integer", example: 1 },
                        userId: { type: "integer", example: 1 },
                    },
                },
                UpdateAssignmentDto: {
                    type: "object",
                    properties: {
                        completed: { type: "boolean", example: true },
                    },
                },
            },
        },
    },
    apis: ["./src/routes/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
