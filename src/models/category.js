import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    categoryId: { type: String, required: true, unique: true },
    categoryName: { type: String, required: true },
},
{
  collection: 'categories'  
});

// Avoid model overwrite in dev with hot-reload
export const Category = mongoose.models.Category || mongoose.model("Category", categorySchema);
