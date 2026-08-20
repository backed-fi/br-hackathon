require('dotenv').config();

// SECURITY FIX: Replaced hardcoded ORM credentials with strict environment variable evaluation.
// This ensures the backend fails closed immediately if critical secrets are missing.
const requiredEnv = (name) => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

module.exports = {
  entities: ['./dist/domain/**/model/*.js'],
  dbName: process.env.DATABASE_NAME || 'br-hackathon',
  migrations: {
    path: './src/persistance/migrations',
  },
  type: 'postgresql',
  host: requiredEnv('DATABASE_HOST'),
  port: Number(process.env.DATABASE_PORT || 5433),
  user: requiredEnv('DATABASE_USER'),
  // SECURITY FIX: Database password is now securely injected via environment variables.
  password: requiredEnv('DATABASE_PASSWORD'),
};