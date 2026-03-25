import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import connectToDatabase from "@/lib/mongodb";
import { Product } from "@/models/Product";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_mockkey",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "mocksecret",
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { productId } = await req.json();

    if (!productId) {
      return NextResponse.json({ error: "Product ID required" }, { status: 400 });
    }

    await connectToDatabase();
    
    // In a real app we'd fetch the exact product price.
    // For simulation if productId doesn't match an actual object id, we use a fallback
    let price = 1499;
    try {
      const product = await Product.findById(productId);
      if (product) {
        price = product.price;
      }
    } catch(e) {
      // Invalid object id format, use fallback for mock checkout
    }

    const options = {
      amount: price * 100, // Amount in paise
      currency: "INR",
      receipt: `receipt_${Date.now()}_${productId.substring(0, 5)}`,
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json(order);
  } catch (error: any) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
