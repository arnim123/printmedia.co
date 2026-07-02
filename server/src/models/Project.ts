// ============================================================
// PrintCraft Studio — Project Model
// ============================================================

import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  productType: string;
  productSizeId: string;
  pages: Array<{
    id: string;
    name: string;
    objects: any[];
    background: any;
    width: number;
    height: number;
  }>;
  thumbnail?: string;
  status: 'draft' | 'completed' | 'ordered';
  tags: string[];
  isFavorite: boolean;
  versions: Array<{
    data: any;
    timestamp: Date;
    label?: string;
  }>;
}

const projectSchema = new Schema<IProject>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true, default: 'Untitled Design' },
  productType: { type: String, required: true },
  productSizeId: { type: String, required: true },
  pages: { type: Schema.Types.Mixed, default: [] },
  thumbnail: String,
  status: { type: String, enum: ['draft', 'completed', 'ordered'], default: 'draft' },
  tags: { type: [String], default: [] },
  isFavorite: { type: Boolean, default: false },
  versions: [{
    data: Schema.Types.Mixed,
    timestamp: { type: Date, default: Date.now },
    label: String,
  }],
}, { timestamps: true });

projectSchema.index({ userId: 1, updatedAt: -1 });

export const Project = mongoose.model<IProject>('Project', projectSchema);
