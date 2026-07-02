// ============================================================
// PrintCraft Studio — User Model
// ============================================================

import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin' | 'designer';
  plan: 'free' | 'pro' | 'enterprise';
  brandKit: {
    colors: string[];
    fonts: string[];
    logos: string[];
  };
  comparePassword(candidate: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6, select: false },
  name: { type: String, required: true, trim: true },
  avatar: String,
  role: { type: String, enum: ['user', 'admin', 'designer'], default: 'user' },
  plan: { type: String, enum: ['free', 'pro', 'enterprise'], default: 'free' },
  brandKit: {
    colors: { type: [String], default: [] },
    fonts: { type: [String], default: [] },
    logos: { type: [String], default: [] },
  },
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidate: string): Promise<boolean> {
  return bcrypt.compare(candidate, this.password);
};

export const User = mongoose.model<IUser>('User', userSchema);
