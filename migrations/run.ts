import { up, down } from './001_initial_schema';
import pool from '../src/config/database';

const runMigrations = async () => {
  try {
    console.log('Running migrations...');
    await up();
    console.log('Migrations completed successfully');
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    await pool.end();
    process.exit(1);
  }
};

runMigrations();