import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    body: { type: String, required: true },
    pincode: { type: String, index: true },
    type: { type: String, enum: ["notice", "jobs", "events", "emergency"], default: "notice" }
  },
  { timestamps: true }
);

export const Announcement =
  mongoose.models.Announcement || mongoose.model("Announcement", announcementSchema);
