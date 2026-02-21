import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String,},
    price: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);