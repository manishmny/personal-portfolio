import asyncHandler from "express-async-handler";
import Inquiry from "../models/inquieryModel.js";
import Admin from "../models/adminModel.js";

export const createInquiry = asyncHandler(async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const user = Inquiry.findOne({ email });

    if (user) {
      res.status(201).json({ message: "Thanks for connecting!" });
    }

    const inquiry = await Inquiry.create({
      name,
      email,
      message,
    });

    res.status(201).json({ message: "Thanks for connecting!" });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export const getInquiry = asyncHandler(async (req, res) => {
  const id = req.user.id;

  const admin = await Admin.findOne({ _id: id });

  if (!admin) {
    res.status(404);
    throw new Error("Admin not exist!");
  }
  try {
    const inquiry = await Inquiry.find().sort({ createdAt: -1 });

    if (inquiry.length == 0) {
      res.status(404).json({ inquiry: [], message: "No data found!" });
    }

    res.status(200).json({ inquiry, message: "Inquiry data found!" });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});
