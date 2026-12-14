const express = require("express");
const path = require("path"); 
const port = 8080;
const app = express();
const { v4: uuidv4 } = require("uuid");


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        id: uuidv4(),
        username: "Sumant Kumar",
        title: "My First Post",
        content: "This is my first post on this blog. I am excited to share my thoughts and experiences with you all. Stay tuned for more updates!",
    },
    {
        id: uuidv4(),
        username: "Rahul Sharma",
        title: "A Day in the Life",
        content: "Today, I want to share a glimpse into my daily routine. From morning workouts to evening reflections, join me as I navigate through the ups and downs of life.",
    },
    {
        id: uuidv4(),
        username: "Anjali Verma",
        title: "Travel Diaries",
        content: "Join me on my travel adventures as I explore new destinations, cultures, and cuisines. From breathtaking landscapes to vibrant cityscapes, there's always something exciting to discover!",
    },
    {
        id: uuidv4(),
        username: "Priya Singh",
        title: "Tech Trends",
        content: "In this blog, I will be discussing the latest trends in technology, including AI, blockchain, and more. Stay updated with the ever-evolving world of tech!",
    },
    {
        id: uuidv4(),
        username: "Rohit Mehta",
        title: "Fitness Journey",
        content: "Follow my fitness journey as I share tips, workouts, and motivation to help you achieve your health goals. Let's get fit together!",
    },
];

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", (req, res) => {
    let { username, title, content } = req.body;
    let newPost = { id: uuidv4(), username, title, content };
    posts.push(newPost);
    res.redirect("/posts");
     
});
app.get("/posts/:id", (req, res) => {
    let {id} = req.params;
    let post = posts.find((post) => post.id === id);
     
   res.render("show.ejs", { post });
});

app.post("/posts/:id/edit", (req, res) => {
    let {id} = req.params;
    let { username, title, content } = req.body;
    let post = posts.find((post) => post.id === id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    post.username = username;
    post.title = title;
    post.content = content;
    res.redirect(`/posts/${id}`);
});

app.get("/posts/:id/edit", (req, res) => {
    let {id} = req.params;
    let post = posts.find((post) => post.id === id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    res.render("edit.ejs", { post });
});

app.get("/posts", (req, res) => {
    res.render("quora.ejs", { posts });
});

app.post("/posts/:id/delete", (req, res) => {
    let {id} = req.params;
    posts = posts.filter((post) => post.id !== id);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log("Listening to port : 8080");
});
 