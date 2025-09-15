
import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL;

if (!MONGODB_URL) {
    throw new Error("Please define the MONGODB_URL environment variable");
}


if (!global.mongoose) {
    global.mongoose = { conn: null, promise: null }
}

export async function dbConnect() {
    if (global.mongoose.conn) return global.mongoose.conn;

    if (!global.mongoose.promise) {
        global.mongoose.promise = mongoose.connect(MONGODB_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        }).then((mongoose) => mongoose)
    }

    global.mongoose.conn = await global.mongoose.promise;
    return global.mongoose.conn;
}