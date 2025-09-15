import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongoDB";
import { Category } from "@/models/category";
import { Product } from "@/models/product";
import OrderItem from "@/models/OrderItem";

export async function POST(request) {
  try {
    await dbConnect();

    const data = await request.json();

    const newProduct = new Product(data);

    const savedProduct = await newProduct.save();

    return NextResponse.json(
      { message: "Product added successfully", product: savedProduct },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to add product:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { error: "Product Code already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}


export async function PUT(request) {
  await dbConnect();

  const product = await request.json();

  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      product._id,
      product,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ product: updatedProduct }, { status: 200 });
  } catch (error) {
    console.error('Error updating Product:', error);
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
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
      const product = await Product.findOne({ _id: id }).populate('category');

      if (!product) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({ product }, { status: 200 });
    } else {

      // request does not have search query param so fetching all users
      const products = await Product.find().populate('category').exec();
      return NextResponse.json({ products }, { status: 200 });
    }
  } catch (error) {
    console.error("Error fetching product(s):", error);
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

    const orderItems = await OrderItem.find({ productId: id });

    if (orderItems.length > 0) {
      return NextResponse.json(
        { error: 'Product exist in one or more orders, cannot be deleted. ' },
        { status: 400 })
    }



    const deletedProduct = await Product.findByIdAndDelete(
      id
    );

    if (!deletedProduct) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ product: deletedProduct }, { status: 200 });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
