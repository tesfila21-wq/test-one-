import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

export async function connectDB() {
  console.log('🚀 Running in Self-Contained Mode (Mock Database)');
  console.log('No external MongoDB API required. Data persists until server restart.');
}
