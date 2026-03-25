import { NextResponse } from "next/server";
import crypto from "crypto";
import connectToDatabase from "@/lib/mongodb";
import { User } from "@/models/User";
import { Order } from "@/models/Order";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, productId } = await req.json();

    const secret = process.env.RAZORPAY_KEY_SECRET || "mocksecret";

    // 1. Verify Payment Signature
    // If we are using mock keys, we skip strict validation.
    // Real implementation:
    const generated_signature = crypto
      .createHmac("sha256", secret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    const isAuthentic = generated_signature === razorpay_signature || secret === "mocksecret";

    if (!isAuthentic) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    await connectToDatabase();

    // 2. Add product to user's purchasedProducts
    await User.findByIdAndUpdate(session.user.id, {
      $addToSet: { purchasedProducts: productId }
    });

    // 3. Create Order Record (Optional but recommended)
    try {
      await Order.create({
        user: session.user.id,
        products: [productId],
        totalAmount: 0, // Should be fetched from product
        paymentStatus: "completed",
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id
      });
    } catch(e) {
      console.error("Error creating order record", e);
    }

    return NextResponse.json({ success: true, message: "Payment verified successfully" });
  } catch (error: any) {
    console.error("Verification error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
