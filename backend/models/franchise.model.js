const mongoose = require("mongoose");

const franchiseSchema = mongoose.Schema(
  {
    franchiseName: {
      type: String,
      required: true,
    },
    conference: {
      type: String,
      required: true,
    },
    prize: {
      type: String,
      required: true,
    },
    logo: {
      type: String,
      required: true,
    },
    jersey1: {
      type: String,
      required: true,
    },
    jersey2: {
      type: String,
      required: true,
    },
    franchiseContent: {
      type: String,
      required: true,
    },
  },
  { timestamps: { createdAt: true } },
);

module.exports = mongoose.model("franchise", franchiseSchema);
