import express from 'express';
import { MongoClient, ObjectId } from 'mongodb';
const app = express();


const dbName = 'school';
const collect = 'students';
const url = 'mongodb://localhost:27017';


const client = new MongoClient(url);


// async function dbConnection() {
//    await client.connect();
//     const db = client.db(dbName);
//     const collection = db.collection(collect);
//     const result =await collection.find().toArray();
//     console.log(result);

// }
// dbConnection();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }))
app.use(express.json());
// app.get('/', async (req, resp) => {
//     await client.connect;
//     const db = client.db(dbName);
//     const collection = db.collection(collect);
//     const result = await collection.find().toArray();
//     // resp.send(result)
//     //alldata.ejs
//     resp.render("alldata", { result })
// })


// new  modern ways

client.connect().then((connction) => {
    const db = connction.db(dbName);


    app.get('/api', async (req, resp) => {
        const collection = db.collection(collect);
        const result = await collection.find().toArray();
        resp.send(result)
    })
    app.get("/ui", async (req, resp) => {
        const collection = db.collection("students")
        const students = await collection.find().toArray();
        resp.render('students', { result: students })
    })
    app.get('/ui/adduser', (req, resp) => {
        resp.render('addUser')
    })
    app.post('/submit-user', async (req, resp) => {
        // const result = req.body;
        // console.log(result);
        const collection = db.collection(collect);
        const result = await collection.insertOne(req.body)
        // console.log(result);
        if (result.acknowledged) {
            resp.send("data submited...")
        } else {
            resp.send("data is not save in this moments ")
        }
    })



    app.post("/add-student-api", async (req, resp) => {
        console.log(req.body);
        const { name, age, email } = req.body;
        if (!name || !age || !email) {
            resp.send({ message: "operation failed", success: false })
            return false
        }
        const collection = db.collection("students");
        const result = await collection.insertOne(req.body)
        resp.send({ message: "data stored", success: true, result: result })
    })

    // postman check api
    // app.delete('/delete/:id', async (req, resp) => {

    //     const collection = db.collection(collect);
    //     const result = await collection.deleteOne({ _id: new ObjectId(req.params.id) });
    //     console.log(result);

    // })


    app.get("/ui/delete/:id", async (req, resp) => {
        console.log(req.params.id);
        const collection = db.collection(collect)
        const result = await collection.deleteOne({ _id: new ObjectId(req.params.id) })
        if (result) {
            resp.send("<h1>Student record deleted<h1>")
        } else {
            resp.send("<h1>Student record  not deleted<h1>")
        }
    })

    app.get("/ui/update/:id", async (req, resp) => {
        console.log(req.params.id);
        const collection = db.collection(collect);
        const result = await collection.findOne({ _id: new ObjectId(req.params.id) })
        console.log(result);

        resp.render('update', { result })
    })


    //  update postman se check krne ke liye kr rhe hai 
    app.get("/update/:id", async (req, resp) => {
        console.log(req.params.id);
        const collection = db.collection(collect);
        const result = await collection.findOne({ _id: new ObjectId(req.params.id) })
        resp.send({
            message: "result fetched successfully ",
            success: true,
            result: result
        })
    })

    // post method update form data to submit

    app.post("/ui/update/:id", async (req, resp) => {
        // console.log(req.params.id);
        // console.log(req.body);
        const id = req.params.id;
        const collection = db.collection(collect);
        const result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: req.body })
        resp.send({
            message: "data updated..",
            success: true,
            result: result
        })
    })



    //  api ke throw via postman

    app.put("/update/:id", async (req, resp) => {
        // console.log(req.params.id);
        // console.log(req.body);
        const id = req.params.id;
        const collection = db.collection(collect);
        const result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: req.body })
        if (result) {
            resp.send({
                message: "data updated..",
                success: true,
                result: result
            })
        } else {
            resp.send({
                message: "data not updated..",
                success: false,
                result: null
            })
        }
    })
});
app.listen(3000);