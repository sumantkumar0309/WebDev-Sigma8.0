const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const ExpressError = require("./ExpressError.js");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

main()
    .then(() => {
        console.log("Connection Successful ")
    }).catch((err) => {
        console.log(err);
    })

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

// Index ROUTE - Display all chats
app.get("/chats", async (req, res) => {
    const chats = await Chat.find();
    res.render("chats.ejs", { chats });
});

// New Route - Show form to create new chat
app.get("/chats/new", (req, res) => {
    res.render("new.ejs");
});

// Create Route - Handle form submission

app.post("/chats", async (req, res) => {
    try {
        const { from, to, msg } = req.body;

        const newChat = new Chat({
            from: from,
            to: to,
            msg: msg,
            created_at: new Date(),
        });

        await newChat.save();
        res.redirect("/chats");
    }
    catch (err) {
        next(err);
    }
});

function asyncWrap(fn) {
    return function (req, res, next) {
        fn(req, res, next).catch((err) => next(err));
    };
}
//show Route
app.get("/chats/:id", asyncWrap(async (req, res, next) => {

    let { id } = req.params;
    let chat = await Chat.findById(id);
    if (!chat) {
        return next(new ExpressError(404, "Chat not found or Deleted"));
    }
    res.render("show.ejs", { chat });


}));

// Edit Route - Show form to edit one chat
app.get("/chats/:id/edit", async (req, res) => {
    try {
        const { id } = req.params;
        const chat = await Chat.findById(id);
        res.render("edit.ejs", { chat });
    } catch (err) {
        next(err);
    }

});

// Update Route - Save edited chat
app.post("/chats/:id", async (req, res) => {
    const { id } = req.params;
    const { from, to, msg } = req.body;

    await Chat.findByIdAndUpdate(id, { from, to, msg });
    res.redirect("/chats");
});

// Delete Route - Delete one chat
app.post("/chats/:id/delete", async (req, res) => {
    const { id } = req.params;
    await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
});

app.get("/", (req, res) => {
    res.redirect("/chats");
});

app.use((err, req, res, next) => {
    console.log(err.name);
    next(err);
});

//Error haldling midleware
app.use((err, req, res, next) => {
    let { status = 500, message = " Some issue occured" } = err;
    res.status(status).send(message);
});

app.listen(8080, () => {
    console.log("Server is listening on port 8080")
});
// let chat1 = new chat({
//     from: "Vidu",
//     to: "Raju",
//     msg: "Please share me your notes",
//     created_at: new Date(),
// });

// chat1.save().then((res) => {
//     console.log(res);
// });