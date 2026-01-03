import express from 'express';
import jsondata from '/Users.json' 
const app = express();
const port = 3000;
//with { type: 'json' }
app.get('/', (req, resp) => {
    console.log(jsondata);
    
    resp.send(jsondata);  
})
app.listen(port, () => {
    console.log(`this is run port no ${port}`);

})