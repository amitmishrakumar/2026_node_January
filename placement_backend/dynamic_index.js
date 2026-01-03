import express from 'express';
const app = express();
app.get("/", (req, resp) => {
    const users = ["anil", "sam", "peter", "sidhu"];
    let result = `<ul>`;
    for (let index = 0; index < users.length; index++) {
        result += `<li> <a href="/user/${users[index]}">${users[index]}</li>`;
    }
    result += `</ul>`;
    resp.send(result);
})


app.get("/user/:name", (req, resp) => {
    const username = req.params.name;
    resp.send(`this is ${username}'s profile page `)
})
app.listen(3200);