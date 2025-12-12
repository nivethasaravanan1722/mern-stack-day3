const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://Jungkook:usJVn4GDIZRkk2Cn@cluster0.e0a6hz0.mongodb.net/EmployeeDB")
.then(() => console.log("Connected"))
.catch((err) => console.log(err));
