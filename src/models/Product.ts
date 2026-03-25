import mongoose, { Document, Model, Schema } from "mongoose";

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  category: "Style" | "Pack" | "Tone" | "Course";
  demoAudioUrl?: string;
  fileUrl: string;       // The actual zip file or private access link
  coverImageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: {
      type: String,
      enum: ["Style", "Pack", "Tone", "Course"],
      required: true,
    },
    demoAudioUrl: { type: String },
    fileUrl: { type: String, required: true },
    coverImageUrl: { type: String },
  },
  { timestamps: true }
);

export const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", productSchema);
