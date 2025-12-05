"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.pool = new pg_1.Pool({
    host: process.env.DB_Host || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'taskdb',
    user: process.env.DB_USER || 'developer',
    password: process.env.DB_PASSWORD || 'localdev',
});
exports.pool.on('error', (err) => {
    console.error('Unexpected database error:', err);
    process.exit(-1);
});
exports.default = exports.pool;
//# sourceMappingURL=database.js.map