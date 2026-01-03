import express from 'express'
import { MongoClient } from 'mongodb'
import cors from 'cors'
const app = express();

const client = new MongoClient("mongodb://127.0.0.1:27017");
client.connect().then(() => {
    console.log("MongoDB connected");
});

app.use(cors());
app.use(express.json());

app.post("/signup", async(req, resp) => {
    const db = client.db("school");
    const collection = db.collection('students')
    const result = await collection.insertOne(req.body)
        console.log(result);
        
    // const finaldata = result
    

})
app.listen(5000);