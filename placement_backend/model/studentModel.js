import mongoose from "mongoose";
import StudentSchema from "../schema/studentSchema.js";
const studentModel = mongoose.model('students', StudentSchema);
export default studentModel;