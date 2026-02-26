import mongoose from "mongoose";

const quotaSchema = new mongoose.Schema({
  name: { type: String, required: true }, // KCET, COMEDK, Management
  totalSeats: { type: Number, required: true },
  filledSeats: { type: Number, default: 0 }
});

const programSchema = new mongoose.Schema({
  name: { type: String, required: true }, // CSE
  department: String,
  intake: { type: Number, required: true },
  academicYear: String,
  courseType: { type: String, enum: ["UG", "PG"] },
  entryType: { type: String, enum: ["Regular", "Lateral"] },
  quotas: [quotaSchema],
});

export default mongoose.model("Program", programSchema);