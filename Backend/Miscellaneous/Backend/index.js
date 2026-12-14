const express = require('express');
const app = express();
 

const port = 8080;

app.use(express.urlencoded({extended: true}));    //used to parse the data from the form and make it available in req.body. used to understand the diff type of data for ex json or urlencoded data. extended: true means that it can parse nested objects and arrays, while extended: false means that it can only parse simple key-value pairs.
app.use(express.json());
 
app.get("/register", (req, res) =>  {
    let {username, password} = req.query;
    res.send(`standard GET respond for user: ${username} ......WELCOME!!!! `);
});

app.post("/register", (req, res) => {
    let {username, password} = req.body;
    res.send(`Standard POST respond for user: ${username}, password: ${password} ......WELCOME!!!!`);
});
    

app.listen(port , () => {
    console.log(`listen to port ${port}`);
     
});