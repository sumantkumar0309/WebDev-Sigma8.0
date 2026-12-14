const express = require("express");
const app = express();
const path = require("path");   

const port = 3000;

app.use(express.static(path.join(__dirname, "/public/css")));    
app.use(express.static(path.join(__dirname, "/public/js")));    

app.set ("view engine", "ejs");
app.set ("views", path.join (__dirname, "/views"));

app.get ("/", (req, res) => {
    res.render("home.ejs");
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});

//for rolldice
app.get ("/rolldice", (req, res) => {
    let diceVal = Math.floor(Math.random() * 6) + 1;
    res.render("rolldice.ejs", { num: diceVal});
});

//for instagram 

app.get("/ig/:username",(req, res) => {  // we can call on localhost:3000/ig/dogs and localhost:3000/ig/cats
    let { username } = req.params;
    const instaData = require("./data.json");
    const data = instaData[username];
     if(data){
        res.render("instagram.ejs", { data });
     } else {
        res.render("error.ejs ");
        }
    
});