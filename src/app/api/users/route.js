import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongoDB";
import { User } from "@/models/users";

export async function POST(request) {
  try {
    await dbConnect();

    const data = await request.json();

    const newUser = new User(data);
    await newUser.save();

    return NextResponse.json(
      { message: "User created successfully", user: newUser },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create user:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { error: "Email/Username already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}



export async function GET(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (email) {
      // request has the email query param
      const user = await User.findOne({ email });

      if (!user) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({ user }, { status: 200 });
    } else {
        
      // request does not have search query param so fetching all users
      const users = await User.find();
      return NextResponse.json({ users }, { status: 200 });
    }
  } catch (error) {
    console.error("Error fetching user(s):", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}