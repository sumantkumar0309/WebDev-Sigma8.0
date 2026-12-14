const mongoose = require('mongoose');
 
main()
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://localhost:27017/Test');
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    age: Number
});

const user = mongoose.model("user", userSchema);
 
// const user2 = new user({
//     name: "Jamei Doe",
//     email: "jane.doe@example.com",
//     password: "password123",
//     age: 25
// });
// user2.save()
// .then((res) => 
//   console.log(res))
// .catch((err) =>
//   console.log(err));

// user.insertMany([
//     {
//         name: "Alice Smith",
//         email: "alice.smith@example.com",
//         password: "password123",
//         age: 28
//     },
//     {
//         name: "Bob Johnson",
//         email: "bob.johnson@example.com",
//         password: "password123",
//         age: 35
//     },
//     {
//         name: "rohn Johnson",
//         email: "rohn.johnson@example.com",
//         password: "password123",
//         age: 35
//     },
//     {
//         name: "Suma Johnson",
//         email: "suma.johnson@example.com",
//         password: "password123",
//         age: 35
//     }
// ])
// .then((res) => console.log(res))
// .catch((err) => console.log(err));  

// user.find ({ age: {$lte : 28}})
// .then((res) => {
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// })

// user.findById ("69da23d67942d18cc7ad11ca")
// .then((res) => {
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// })

user.updateMany({name: "Bob Johnson"}, {age: 55})
.then((res)=>{
  console.log(res);
})
 .catch((err)=>{
  console.log(res);
 });

 user.deleteMany({name: "Alice Smith"})
 .then((res)=>{
  console.log(res);
 })
 .catch((res)=>{
  console.log(res);
 })

 user.findByIdAndDelete("69da2370b8d19116921a778f")
 .then((res)=> {
  console.log(res);
 })
 .catch((err)=>{
  console.log(err);
 })
