import mongoose, { Schema, Document } from "mongoose";

export interface ISearch extends Document {
  userQuery: string;
  venueName: string;
  location: string;
  estimatedCost: string;
  whyItFits: string;
  amenities: string[];
  confidenceScore: number;
  groupSize: number;
  createdAt: Date;
  updatedAt: Date;
}

const SearchSchema = new Schema<ISearch>(
  {
    userQuery: { 
      type: String, 
      required: true 
    },
    venueName: { 
      type: String, 
      required: true 
    },
    location: { 
      type: String, 
      required: true 
    },
    estimatedCost: { 
      type: String, 
      required: true 
    },
    whyItFits: { 
      type: String, 
      required: true 
    },
    amenities: { 
      type: [String], 
      default: [] 
    },
    confidenceScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    groupSize: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Search ||
  mongoose.model<ISearch>("Search", SearchSchema);