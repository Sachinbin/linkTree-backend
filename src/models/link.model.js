import mongoose from "mongoose";

const linkSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    url: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: (value) =>
          /^https?:\/\/.+/.test(value),
        message: "Invalid URL format",
      },
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },
    clicks: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const LinkModel = mongoose.model("Link", linkSchema);
export default LinkModel;


