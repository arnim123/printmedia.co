// ============================================================
// PrintCraft Studio — Template Model
// ============================================================

import mongoose, { Schema, Document } from 'mongoose';

export interface ITemplate extends Document {
  name: string;
  category: string;
  productType: string;
  tags: string[];
  pages: any[];
  thumbnail?: string;
  isPremium: boolean;
  isAI: boolean;
  popularity: number;
  createdBy?: mongoose.Types.ObjectId;
}

const templateSchema = new Schema<ITemplate>({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, index: true },
  productType: { type: String, required: true, index: true },
  tags: { type: [String], default: [] },
  pages: { type: Schema.Types.Mixed, default: [] },
  thumbnail: String,
  isPremium: { type: Boolean, default: false },
  isAI: { type: Boolean, default: false },
  popularity: { type: Number, default: 0 },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

templateSchema.index({ category: 1, popularity: -1 });
templateSchema.index({ name: 'text', tags: 'text' });

export const Template = mongoose.model<ITemplate>('Template', templateSchema);
