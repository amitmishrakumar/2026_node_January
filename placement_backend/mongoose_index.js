import mongoose from "mongoose";
import express from 'express';
import studentModel from "./model/studentModel.js";

const app = express();
app.use(express.json());
// async function dbconnection() {
//     await mongoose.connect("mongodb://localhost:27017/school");
//     const schema = mongoose.Schema({
//         "name": String,
//         "age": Number,
//         "email": String
//     });
//     const modeldata = mongoose.model('students', schema);
//     const result = await modeldata.find();
//     console.log(result);

// }
// dbconnection();


await mongoose.connect("mongodb://localhost:27017/school").then(() => {
    console.log("____Connected______");

});
app.get("/", async (req, resp) => {
    const StudentData = await studentModel.find();
    console.log(StudentData);

    resp.send(StudentData)
})

app.post("/save", async (req, resp) => {
    const StudentData = await studentModel.create(req.body);
    console.log(StudentData);
    resp.send(StudentData)
})
app.delete("/delete/:id", async (req, resp) => {
    const StudentData = await studentModel.findByIdAndDelete(req.params.id);
    console.log(StudentData);
    resp.send("deleted record ...")
})

app.put("/update/:id", async (req, resp) => {
    const id = req.params.id;
    // console.log(req.body,id);

    const updateData = await studentModel.findByIdAndUpdate(id, { ...req.body });
    console.log(updateData);
    resp.send("updateData record ...")
})

app.listen(3000);