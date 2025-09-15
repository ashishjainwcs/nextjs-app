import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongoDB";
import { Category } from "@/models/category";
import { Product } from "@/models/product";


export async function POST(request) {
  try {
    await dbConnect();

    const data = await request.json();

    const newCategory = new Category(data);

    const savedCategory = await newCategory.save();

    return NextResponse.json(
      { message: "Category added successfully", category: savedCategory },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to add category:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { error: "Category Id already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}


export async function PUT(request) {
  await dbConnect();

  const { id, categoryId, categoryName } = await request.json();

  try {
    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { categoryId, categoryName },
      { new: true, runValidators: true }
    );

    if (!updatedCategory) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ category: updatedCategory }, { status: 200 });
  } catch (error) {
    console.error('Error updating category:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}


export async function GET(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      // request has the id query param
      const category = await Category.findOne({ id });

      if (!category) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({ category }, { status: 200 });
    } else {

      // request does not have search query param so fetching all users
      const categories = await Category.find();
      return NextResponse.json({ categories }, { status: 200 });
    }
  } catch (error) {
    console.error("Error fetching category(s):", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}


export async function DELETE(request) {
  await dbConnect();

  const { id } = await request.json();

  try {
    const products = await Product.find({ category: id });

    if (products.length > 0) {
      return NextResponse.json(
        { error: 'Category has products and cannot be deleted. ' },
        { status: 400 })
    }

    const deletedCategory = await Category.findByIdAndDelete(
      id
    );

    if (!deletedCategory) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ category: deletedCategory }, { status: 200 });
  } catch (error) {
    console.error('Error deleting category:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
