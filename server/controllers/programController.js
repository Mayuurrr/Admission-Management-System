import Program from "../models/Program.js";

export const createProgram = async (req, res) => {
  try {
    const { intake, quotas } = req.body;

    const totalQuotaSeats = quotas.reduce(
      (sum, q) => sum + q.totalSeats,
      0
    );

    if (totalQuotaSeats !== intake) {
      return res.status(400).json({
        message: "Total quota seats must equal intake"
      });
    }

    const program = await Program.create(req.body);
    res.status(201).json(program);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPrograms = async (req, res) => {
  const programs = await Program.find();
  res.json(programs);
};