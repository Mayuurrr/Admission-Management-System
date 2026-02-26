import Program from "../models/Program.js";
import Applicant from "../models/Applicant.js";

export const getDashboard = async (req, res) => {
  try {
    const programs = await Program.find();

    const applicants = await Applicant.find();

    res.json({
      totalIntake: programs.reduce((sum, p) => sum + p.intake, 0),
      totalAdmitted: applicants.filter(a => a.admissionNumber).length,
      feePending: applicants.filter(a => a.feeStatus === "Pending"),
      documentPending: applicants.filter(a => a.documentStatus !== "Verified"),
      programs
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};