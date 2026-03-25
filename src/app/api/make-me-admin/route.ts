import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { User } from "@/models/User";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const email = url.searchParams.get("email");
    const secret = url.searchParams.get("secret");

    // A simple secret key to prevent random people from becoming admin
    if (secret !== "matthew2026") {
      return NextResponse.json({ error: "Unauthorized. Invalid secret key." });
    }

    if (!email) {
      return NextResponse.json({ error: "Please provide an email address in the URL." });
    }

    await connectToDatabase();
    
    const user = await User.findOneAndUpdate(
      { email },
      { role: "admin" },
      { new: true }
    );

    if (!user) {
      return NextResponse.json({ error: "User not found. Please register an account on the website first before becoming an admin." });
    }

    return NextResponse.json({ 
      success: true, 
      message: `Success! ${email} is now an Admin! You can now visit the /admin page to manage products.`,
      action: "Go to /admin and log in."
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message });
  }
}
