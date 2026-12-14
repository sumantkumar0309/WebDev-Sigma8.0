const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

// middleware
// app.use((req, res, next) => {
     
//     console.log("Hii, I am 1st Middleware");
//     res.send("Middleware Finished");
//     next();
// });
 
// app.use((req,res,next) => {
//     req.time = Date.now();
//     console.log(req.method,req.path, req.responseTime, req.hostname,req.time);
//     next();
// });
app.get( (req, res, next ) => {
    console.log("I am only for random.")
    next();
});
const checkToken = (req,res,next) => {
    let {token} = req.query;
    if(token === "giveaccess"){
        next();
    }
    throw new ExpressError(401,"Access Denied..!!");
};
app.get("/api", checkToken,  (req,res) => {
    res.send("Yahhh, I got the data....!!"); 
})

app.get("/", (req, res) => {
    res.send("hii, i am root");
});

app.use("/random", (req, res) => {
    console.log("hii, i am random page");
});
app.get("/err", (req, res) => {
    
    abcd = abcd;
});

app.get("/admin", (req, res) => {
    throw new ExpressError(401,"Access to admin is denied");
});
app.use((err, req, res, next) => {
     let {status, message} = err;
     res.status(status).send(message);
});
 
//for 404
// app.use( (req, res) => {
//     res.send("page not found!");
// });

app.listen(3030, () => {
    console.log("Server listening to the port 3030");
});