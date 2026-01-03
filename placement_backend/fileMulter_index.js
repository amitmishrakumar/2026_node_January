import express from 'express';
import multer from 'multer';
const app = express();

app.use('/upload', express.static('upload'));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'upload')
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    },
})
// const upload = multer({ dest: 'upload' })
const upload = multer({ storage })

app.get("/", (req, resp) => {
    resp.send(`
        <form action='/upload' method="post" enctype="multipart/form-data" >
        <input type="file" name="myfile" />
        <button>Upload file</button>
        </form>
        `)
})
app.post("/upload", upload.single('myfile'), (req, resp) => {
    resp.send({
        message: 'file uploded',
        info: req.file
    })
})
app.listen(3000);