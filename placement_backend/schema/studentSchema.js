import mongoose from "mongoose";
const StudentSchema = mongoose.Schema({
    "name": String,
    "age": Number,
    "email": String
});
export default StudentSchema;