import mongoose, { Document } from 'mongoose';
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
export declare const User: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, {}> & IUser & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=User.d.ts.map