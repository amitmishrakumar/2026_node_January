import express from 'express';
const app = express();
app.set('view engine', 'ejs');

// app.get('/', (req,resp) => {
//     resp.render('Home', {
//         name: "amit mishra ",
//         ytChannel: "youtube channel by freelancing ",
//         age:24
//     });
// })
app.use(express.urlencoded({ extends: false }))

app.get('/add_User', (req, resp) => {
    resp.render('addUser');
})

app.post('/submit-user', (req, resp) => {
    // console.log(req.body);
    resp.render('submitUser', req.body);
})

app.listen(3000, () => {
    console.log("server run port no 3000");
})