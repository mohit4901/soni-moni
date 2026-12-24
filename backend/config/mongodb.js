import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log("DB Connected");
        });

        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "e-commerce",
            maxPoolSize: 10,
            minPoolSize: 1,
            serverSelectionTimeoutMS: 5000
        });

    } catch (error) {
        console.log("MongoDB connection error:", error.message);
        process.exit(1);
    }
};

export default connectDB;
