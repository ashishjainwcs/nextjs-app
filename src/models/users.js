import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    gender: { type: String, required: true },
    dateOfBirth: { type: String, required: true },
    address: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    userType: { type: String, required: true },
},
{
  collection: 'users'  
});

// Avoid model overwrite in dev with hot-reload
export const User = mongoose.models.User || mongoose.model("User", userSchema);
