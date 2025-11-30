
import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  type: String,
  customIssue: String,
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: String,
});

export default mongoose.model("Report", reportSchema);
