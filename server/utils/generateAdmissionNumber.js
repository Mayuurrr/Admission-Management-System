import Applicant from "../models/Applicant.js";

const generateAdmissionNumber = async (applicant) => {
  const count = await Applicant.countDocuments({
    program: applicant.program,
    admissionNumber: { $exists: true }
  });

  const serial = String(count + 1).padStart(4, "0");

  return `INST/2026/${applicant.program.courseType}/${applicant.program.name}/${applicant.quotaType}/${serial}`;
};

export default generateAdmissionNumber;