import express from 'express';
import "dotenv/config";
import mongoose from 'mongoose';
import {router} from './routes/user.route.js';

const app = express();
const PORT = process.env.PORT || 6000;
app.use(express.json());


mongoose.connect(process.env.MONGODB_URL, {dbName: "Assignment"})
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((error) => {
        console.log("Error connecting to MongoDB:", error);
    });

mongoose.connection.once("connected", () => {
    console.log("Connected Database", mongoose.connection.name);
})


app.use("/api/v1/users", router);



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});