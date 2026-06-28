import mongoose, { Schema, model, models } from 'mongoose';
import type { WasteCategory } from '@/lib/types';

export interface IWasteLog {
  _id: mongoose.Types.ObjectId;
  category: WasteCategory;
  weight: number;
  lat: number;
  lng: number;
  createdAt: Date;
}

const WasteLogSchema = new Schema<IWasteLog>(
  {
    category: {
      type: String,
      enum: ['Plastic', 'E-Waste', 'Organic', 'Metal', 'Glass', 'Other'],
      required: [true, 'Category is required'],
    },
    weight: {
      type: Number,
      required: [true, 'Weight is required'],
      min: [0.01, 'Weight must be at least 0.01 kg'],
    },
    lat: {
      type: Number,
      required: [true, 'Latitude is required'],
      min: -90,
      max: 90,
    },
    lng: {
      type: Number,
      required: [true, 'Longitude is required'],
      min: -180,
      max: 180,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

const WasteLog =
  (models.WasteLog as mongoose.Model<IWasteLog>) ||
  model<IWasteLog>('WasteLog', WasteLogSchema);

export default WasteLog;
