const mongoose = require("mongoose");
const chat = require("./models/chat.js");


main()
    .then(() => {
        console.log("Connection Successful ")
    }).catch((err) => {
        console.log(err);
    })

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

let allChats = [
    {
        from: "sumant",
        to: "Raju",
        msg: "Send me your Project",
        created_at: new Date(),
    },
    {
        from: "Raj Kumar",
        to: "Pooja",
        msg: "Next day i want to see you",
        created_at: new Date(),
    },
    {
        from: "ramesh",
        to: "rajesh",
        msg: "Lets move toward",
        created_at: new Date(),
    },
    {
        from: "Anu",
        to: "Abhi",
        msg: "Abhi kha ho",
        created_at: new Date(),
    },
    {
        from: "Anshu",
        to: "Alu",
        msg: "Send me your Fathers Number",
        created_at: new Date(),
    },
    {
        from: "Ramu",
        to: "Kaju",
        msg: "Send me your Notes",
        created_at: new Date(),
    },
];

chat.insertMany(allChats)
    .then(() => mongoose.connection.close())
    .catch((err) => console.log(err));