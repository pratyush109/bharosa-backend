import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";


export type UserDocument = User & Document;

@Schema({ timestamps: true, collection: 'users'})
export class User {

    @Prop ({
      required: true,
      enum: ['customer', 'provider','admin'],
      default:'customer',
    })
    role:string;

    @Prop({trim: true})
    fullName?: string;

    @Prop({
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    })
    email: string;


    @Prop({
        required: true,
        minlength: 8,
        select: false,
    })
    password: string;

    @Prop({  trim: true})
    mobileNumber?: string;


    @Prop({ default: 'default-profile.png', trim: true})
    profilePicture: string;

    @Prop({ trim: true})
    serviceCity?: string;

    @Prop({ trim: true})
    serviceCategory?: string;

    @Prop({ min: 0})
    yearsOfExperience?: number;

   @Prop({ type: [String], default: undefined })
   skills?: string[];
    @Prop({ trim: true})
    professionalDescription?: string;

    @Prop({ trim: true})
    serviceLocation?: string;
}


export const UserSchema = SchemaFactory.createForClass(User);