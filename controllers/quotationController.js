import Quotation from "../models/Quotation.js";
import { v4 as uuidv4 } from "uuid";
import Response from "../models/Response.js";

export const createQuotation = async (req, res) => {
  const { title, description } = req.body;

  const quotation = await Quotation.create({
    title,
    description,
    shareId: uuidv4()
  });

  res.json({
    ...quotation._doc,
    shareLink: `${process.env.FRONTEND_URL}/quote/${quotation.shareId}`
  });
};

export const getQuotationByShareId = async (req, res) => {
  const quotation = await Quotation.findOne({
    shareId: req.params.shareId
  });

  res.json(quotation);
};


export const getAllQuotations = async (req, res) => {
  try {
    const quotations = await Quotation.find().sort({ createdAt: -1 });

    const result = await Promise.all(
      quotations.map(async (q) => {
        const responses = await Response.find({
          quotationId: q._id,
        });


        const responseCount = responses.length;

        const selected = responses.find(
          (r) => r.status === "selected"
        );

        return {
          ...q._doc,
          responseCount,
          selectedSupplier: selected?.supplierName || null,
          selectedAmount: selected?.amount || null,
        };
      })
    );

    res.json(result);
  } catch (err) {
    console.error(err); 
    res.status(500).json({ msg: "Server error" });
  }
};