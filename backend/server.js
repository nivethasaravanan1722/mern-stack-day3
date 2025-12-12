const express = require('express');
const mongoose = require('mongoose');
const env = require('dotenv').config();
const app = express();
const port = process.env.PORT || 4000;


app.use(express.json());

mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log("Database connected"))
    .catch((err) => console.log(err));

const userSchema = new mongoose.Schema(
    {
        id : {type:Number , required:true , unique:true},
        name : {type:String , required:true},
        age : Number,
        email : String,
        phone : Number
    },
    {
        timestamps:true,
    }
)
const user = mongoose.model("EmpDetails",userSchema)

app.get('/users', async(req, res) => {
    try {
        const users = await user.find(); // fetch all users
        res.status(200).json(users);     // send as JSON
    } catch (err) {
        res.status(500).send("Error fetching users");
        console.log(err);
    }
});

app.post('/adduser', async (req, res) => {
    try {
        const userData = {
            id: req.body.id,
            name: req.body.name,
            age: req.body.age,
            email: req.body.email,
            phone: req.body.phone
        };

        const newUser = new user(userData);
        await newUser.save();

        res.status(201).send("User added successfully");
        
    } catch (err) {
        res.status(500).send("Error adding user");
    }
});

app.get('/getUser/:id', async(req,res) => {
    const userId = await user.findById(req.params.id);
    if(!userId){
        return res.status(404).json({message:"User not found"});
    }
    res.status(200).json(userId);
} )

app.put('/updateUser/:id', async (req, res) => {
    try {
        const updateUser = await user.findOneAndUpdate(
            { id: req.params.id }, // match by custom id
            {
                id: req.body.id,
                name: req.body.name,
                age: req.body.age,
                email: req.body.email,
                phone: req.body.phone
            },
            { new: true }
        );

        if (!updateUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User updated successfully", user: updateUser });
    } catch (err) {
        res.status(500).json({ message: "Error updating user", error: err.message });
    }
});

app.delete('/delete/:id', async (req, res) => {
    try {
        const deletedUser = await user.findOneAndDelete({ id: req.params.id });

        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User deleted successfully", deletedUser });
    } catch (err) {
        res.status(500).json({ message: "Error deleting user", error: err });
    }
});





app.listen(port,() => {
console.log(`Server is running on url : https://localhost:${port}`);
console.log("Mongo URL:", process.env.MONGODB_URL);
})