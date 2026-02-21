import dbConnect from "../../../lib/mongodb";
import User from "../../../models/User";
import { NextResponse } from "next/server";

// GET SINGLE
export async function GET(req, { params }) {
  await dbConnect();
  const user = await User.findById(params.id);
  return NextResponse.json(user);
}

// UPDATE
export async function PUT(req, { params }) {
  await dbConnect();
  const body = await req.json();

  const updatedUser = await User.findByIdAndUpdate(
    params.id,
    body,
    { new: true }
  );

  return NextResponse.json(updatedUser);
}

// DELETE
export async function DELETE(req, { params }) {
  await dbConnect();
  await User.findByIdAndDelete(params.id);

  return NextResponse.json({ message: "User Deleted" });
}