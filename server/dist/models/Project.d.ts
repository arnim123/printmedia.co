import mongoose, { Document } from 'mongoose';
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
export declare const Project: mongoose.Model<IProject, {}, {}, {}, mongoose.Document<unknown, {}, IProject, {}, {}> & IProject & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Project.d.ts.map