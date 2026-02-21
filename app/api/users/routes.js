import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";

// CREATE
export async function POST(req) {
  await dbConnect();
  const body = await req.json();

  const user = await User.create(body);
  return NextResponse.json(user);
}

// GET ALL
export async function GET() {
  await dbConnect();
  const users = await User.find();
  return NextResponse.json(users);
}