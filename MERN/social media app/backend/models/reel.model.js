// this is a HOMEOWORK you have to complete
import mongoose from "mongoose";

const reelSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required,
    },

    mediaType: {
      type: String, 
      enum: ["video"],
      required,
    },

    mediaUrl: {
      type: String,
      required,
    },

    caption: {
      type: String,
      default: "",
    },

    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
      },
    ],

    comments: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "user",
          required,
        },

        text: {
          type: String,
          required,
        },
        createdAt: {
          type: Date,
          default: Date.now(),
        },
      },
    ],
  },
  { timestamps: true }
);

const Reel = mongoose.model("reel", reelSchema);

export default Reel;


// cloudinary mai emial sst wala hai