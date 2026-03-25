"use client";

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Script from "next/script";
import { Lock, ShieldCheck } from "lucide-react";

export default function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: session, status } = useSession();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push(`/login?callbackUrl=/checkout/${id}`);
    } else if (status === "authenticated") {
      // In a real app, we would fetch the product from the DB here via an API route
      // For this implementation, we'll simulate fetching product details
      setProduct({
        id,
        title: "Worship Essentials Pack",
        price: 1499,
        category: "Expansion Pack"
      });
      setLoading(false);
    }
  }, [id, status, router]);

  const initiatePayment = async () => {
    setProcessing(true);
    try {
      // 1. Create order on the server
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id }),
      });
      
      const order = await res.json();

      // 2. Open Razorpay Popup
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_mockkey", // Test mode mock
        amount: order.amount,
        currency: order.currency,
        name: "Matthew Music Media",
        description: `Purchase: ${product.title}`,
        order_id: order.id,
        handler: async function (response: any) {
          // 3. Verify Payment
          const verifyRes = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              productId: id,
            }),
          });
          
          if (verifyRes.ok) {
            router.push("/dashboard?success=true");
          } else {
            alert("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: session?.user?.name || "",
          email: session?.user?.email || "",
        },
        theme: {
          color: "#D4AF37", // Primary gold
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", function (response: any) {
        alert("Payment failed: " + response.error.description);
      });
      rzp.open();
    } catch (error) {
      console.error("Payment initiation error:", error);
      alert("Failed to initiate checkout. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-primary">Loading checkout...</div>;
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <div className="min-h-screen bg-background text-white py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold mb-2 text-white">Secure Checkout</h1>
            <p className="text-gray-400">Complete your purchase to gain instant access.</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="border-b border-border pb-6 mb-6">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-white">{product.title}</h3>
                  <p className="text-sm text-primary tracking-wider uppercase mt-1">{product.category}</p>
                </div>
                <span className="text-lg font-bold">₹{product.price}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-8 text-lg font-bold">
              <span>Total Amount</span>
              <span className="text-2xl text-primary">₹{product.price}</span>
            </div>

            <button
              onClick={initiatePayment}
              disabled={processing}
              className="w-full flex justify-center items-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg hover:bg-primary/90 focus:outline-none transition-all disabled:opacity-50"
            >
              <Lock className="w-5 h-5" />
              {processing ? "Processing..." : `Pay ₹${product.price} Securely`}
            </button>
            
            <div className="mt-6 flex items-center justify-center gap-2 text-gray-500 text-sm">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>Payments are secured by Razorpay using 128-bit encryption.</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
