import mongoose, { Document } from 'mongoose';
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
export declare const Template: mongoose.Model<ITemplate, {}, {}, {}, mongoose.Document<unknown, {}, ITemplate, {}, {}> & ITemplate & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Template.d.ts.map