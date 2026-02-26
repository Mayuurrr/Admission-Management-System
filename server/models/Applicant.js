import mongoose from "mongoose";

const applicantSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: String,
    email: String,
    phone: String,

    category: String,
    entryType: {
      type: String,
      enum: ["Regular", "Lateral"],
      default: "Regular"
    },

    admissionMode: {
      type: String,
      enum: ["Government", "Management"],
      default: "Management"
    },

    allotmentNumber: String,
    marks: Number,

    quotaType: String,

    program: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Program"
    },

    documentStatus: {
      type: String,
      enum: ["Pending", "Submitted", "Verified"],
      default: "Pending"
    },

    feeStatus: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Pending"
    },

    seatAllocated: {
      type: Boolean,
      default: false
    },

    admissionNumber: {
      type: String,
      unique: true,
      sparse: true,
      immutable: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Applicant", applicantSchema);