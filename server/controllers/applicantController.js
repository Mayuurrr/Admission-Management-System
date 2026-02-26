import Applicant from "../models/Applicant.js";

export const createApplicant = async (req, res) => {
  try {
    const applicant = await Applicant.create(req.body);
    res.status(201).json(applicant);
  } catch (error) {
    console.error("Create Applicant Error:", error);
    res.status(500).json({ message: error.message });
  }
};

export const updateFeeStatus = async (req, res) => {
  try {
    const applicant = await Applicant.findById(req.params.id);
    if (!applicant)
      return res.status(404).json({ message: "Applicant not found" });

    applicant.feeStatus = req.body.feeStatus;
    await applicant.save();

    res.json(applicant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateDocumentStatus = async (req, res) => {
  try {
    const applicant = await Applicant.findById(req.params.id);
    if (!applicant)
      return res.status(404).json({ message: "Applicant not found" });

    applicant.documentStatus = req.body.documentStatus;
    await applicant.save();

    res.json(applicant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};