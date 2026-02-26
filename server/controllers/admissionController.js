import Program from "../models/Program.js";
import Applicant from "../models/Applicant.js";

export const allocateSeat = async (req, res) => {
  try {
    const { applicantId, programId, quotaName } = req.body;

    const program = await Program.findById(programId);
    if (!program)
      return res.status(404).json({ message: "Program not found" });

    const applicant = await Applicant.findById(applicantId);
    if (!applicant)
      return res.status(404).json({ message: "Applicant not found" });

    if (applicant.seatAllocated)
      return res.status(400).json({ message: "Seat already allocated" });

    const quota = program.quotas.find(q => q.name === quotaName);
    if (!quota)
      return res.status(400).json({ message: "Invalid quota" });

    if (quota.filledSeats >= quota.totalSeats)
      return res.status(400).json({ message: "Quota full" });

    quota.filledSeats += 1;
    await program.save();

    applicant.program = programId;
    applicant.quotaType = quotaName;
    applicant.seatAllocated = true;

    await applicant.save();

    res.json({ message: "Seat allocated successfully" });

  } catch (error) {
    console.error("Allocate Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// =============================
// CONFIRM ADMISSION
// =============================
export const confirmAdmission = async (req, res) => {
  try {
    const { applicantId } = req.body;

    const applicant = await Applicant.findById(applicantId)
      .populate("program");

    if (!applicant)
      return res.status(404).json({ message: "Applicant not found" });

    if (!applicant.seatAllocated)
      return res.status(400).json({ message: "Seat not allocated" });

    if (applicant.feeStatus !== "Paid")
      return res.status(400).json({ message: "Fee not paid" });

    if (applicant.documentStatus !== "Verified")
      return res.status(400).json({ message: "Documents not verified" });

    if (applicant.admissionNumber)
      return res.status(400).json({ message: "Already confirmed" });

    const count = await Applicant.countDocuments({
      program: applicant.program._id,
      admissionNumber: { $exists: true }
    });

    const serial = String(count + 1).padStart(4, "0");

    const admissionNumber =
      `INST/2026/${applicant.program.courseType || "UG"}/` +
      `${applicant.program.name}/${applicant.quotaType}/${serial}`;

    applicant.admissionNumber = admissionNumber;

    await applicant.save();

    res.json({ admissionNumber });

  } catch (error) {
    console.error("Confirm Error:", error);
    res.status(500).json({ message: error.message });
  }
};