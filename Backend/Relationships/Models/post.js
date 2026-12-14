const mongoose = require("mongoose");
const {Schema} = mongoose;

main()
.then(() => console.log("connection Successful"))
.catch((err) => console.log("Connection failed:", err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}
const userSchema = new Schema({
      username: String,
      email: String,
});

const postSchema = new Schema ({
    content: String,
    likes: Number,
    user: {
        type: Schema.Types.ObjectId,
        ref: "User"
    }
});

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post",postSchema);

const addData = async () => {
    try {
        let user1 = new User({
            username: "Ramesh Kumar",
            email: "rk865@gmail.com",
        });
        
        let savedUser = await user1.save();
        console.log("User saved:", savedUser);

        let post2 = new Post({
            content: "HIi, kese ho kya hal chal",
            likes: 93,
            user: savedUser._id  // Use the saved user's _id
        });

        let savedPost = await post2.save();
        console.log("Post saved:", savedPost);
    } catch (error) {
        console.log("Error saving data:", error);
    }
}; 
addData();