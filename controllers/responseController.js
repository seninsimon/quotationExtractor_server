import Response from "../models/Response.js";
import Quotation from "../models/Quotation.js";

export const submitResponse = async (req, res) => {
  const { shareId } = req.params;

  const quotation = await Quotation.findOne({ shareId });

  if (!quotation) return res.status(404).json({ msg: "Not found" });

  const response = await Response.create({
    quotationId: quotation._id,
    supplierName: req.body.supplierName,
    contact: req.body.contact,
    email: req.body.email,
    amount: req.body.amount,
    notes: req.body.notes,
    textQuote: req.body.textQuote,
    file: req.file?.filename
  });

  res.json(response);
};

export const getResponses = async (req, res) => {
  const { quotationId } = req.params;

  const responses = await Response.find({ quotationId });

  res.json(responses);
};

export const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const current = await Response.findById(id);

    if (!current) {
      return res.status(404).json({ msg: "Response not found" });
    }

    if (status === "selected") {
      await Response.updateMany(
        { quotationId: current.quotationId },
        { status: "reviewed" }
      );
    }

    const updated = await Response.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};