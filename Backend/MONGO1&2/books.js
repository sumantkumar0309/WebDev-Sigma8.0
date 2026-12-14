const mongoose = require('mongoose');
 
main()
.then(() => console.log('Successfully Connected to MongoDB'))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://localhost:27017/amazon');
}

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    author: {
        type: String,
    },
    price: {
        type: Number,
        min: [1,"Please enter a valid price"],
    },
    discount: {
        type: Number,
        default: 0,
    },
    category: {
        type: String,
        enum: ["fiction","non-fiction"],
    }

}) ;

const Book = mongoose.model("Book",bookSchema);

Book.findOneAndUpdate({title: "Physics"},{price: 500},{runValidators: true})
.then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});

// let book3 = new Book({
//     title: "Physics",
//     author: "Rajamouli",
//     price : "1199",
//     category: "non-fiction",
// });

// book3 .save()
//       .then((res)=>{
//         console.log(res);
//       })
//       .catch((err)=>{
//         console.log(err)
//       });