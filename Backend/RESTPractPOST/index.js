const express = require('express');
const app = express();
const port = 5000;
const { v4: uuidv4 } = require('uuid');
const multer = require('multer');
const methodOverride = require('method-override');
const path = require('path');
const fs = require('fs');

app.set("view engine","ejs");
app.set("views", __dirname + "/views");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.use(express.static(__dirname + "/public"));
app.use('/uploads', express.static(__dirname + '/uploads'));

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = __dirname + '/uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, uuidv4() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        const allowedTypes = /pdf/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed'));
        }
    }
});

let posts = [
    {
        id: uuidv4(),
        username: "Sumant Kumar",
        Subject: "PPS",
        Semester: "1st",
        Year: " 2024",
        Branch: "CSE",
        Description: " This is from NEP ",
        File: null,
    },
    {
        id: uuidv4(),
        username: "Rahul Sharma",
        Subject: "FMS",
        Semester: "3rd",
        Year: " 2024",
        Branch: "CSE",
        Description: " This is another post ",
        File: null,
    },
    {
        id: uuidv4(),
        username: "Anjali Verma",
        Subject: "DSA",
        Semester: "2nd",
        Year: " 2024",
        Branch: "CSE",
        Description: " This is another post ",
        File: null,

    },
    {
        id: uuidv4(),
        username: "Priya Singh",
        Subject: "OS",
        Semester: "4th",
        Year: " 2024",  
        Branch: "CSE",
        Description: " This is another post ",
        File: null,
    },
    {
        id: uuidv4(),
        username: "Rohit Mehta",
        Subject: "DBMS",
        Semester: "2nd",    
        Year: " 2024",
        Branch: "CSE",
        Description: " This is another post ",
        File: null,
    }
];

// Route to display all posts
app.get("/posts",(req,res) => {
    res.render("mainPosts.ejs",{posts})
});

// Route to show upload form
app.get("/posts/new", (req, res) => {
    res.render("uploadForm.ejs");
});

// Route to handle file upload
app.post("/posts", upload.single('pdf'), (req, res) => {
    const { username, Subject, Semester, Year, Branch, Description } = req.body;
    
    if (!username || !Subject || !Semester || !Year || !Branch || !Description) {
        return res.status(400).send("All fields are required");
    }
    
    const newPost = {
        id: uuidv4(),
        username: username,
        Subject: Subject,
        Semester: Semester,
        Year: Year,
        Branch: Branch,
        Description: Description,
        File: req.file ? req.file.filename : null,
    };
    
    posts.push(newPost);
    res.redirect("/posts");
});

// Route to download file
app.get("/download/:filename", (req, res) => {
    const filename = req.params.filename;
    const filepath = path.join(__dirname, '/uploads/', filename);
    
    if (fs.existsSync(filepath)) {
        res.download(filepath);
    } else {
        res.status(404).send("File not found");
    }
});

// Route to delete post
app.delete("/posts/:id", (req, res) => {
    const { id } = req.params;
    const postIndex = posts.findIndex(post => post.id === id);
    
    if (postIndex === -1) {
        return res.status(404).send("Post not found");
    }
    
    const post = posts[postIndex];
    if (post.File) {
        const filepath = path.join(__dirname, '/uploads/', post.File);
        if (fs.existsSync(filepath)) {
            fs.unlinkSync(filepath);
        }
    }
    
    posts.splice(postIndex, 1);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
