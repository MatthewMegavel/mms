import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import connectToDatabase from "@/lib/mongodb";
import { User } from "@/models/User";
import { Product } from "@/models/Product";
import { ShoppingBag, Download, Key, PlayCircle } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  await connectToDatabase();
  
  // Fetch user with populated products
  // Note: We need to register Product model before populating if it's not already compiled,
  // but since we import it, it should be registered.
  const user = await User.findById(session.user.id).populate("purchasedProducts");

  if (!user) {
    redirect("/login");
  }

  const purchasedProducts = user.purchasedProducts || [];

  return (
    <div className="min-h-screen bg-background text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
              Welcome back, <span className="text-primary">{user.name}</span>
            </h1>
            <p className="text-gray-400">
              Access your purchased tones, styles, and courses here.
            </p>
          </div>
          {session.user.role === "admin" && (
            <Link href="/admin" className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 px-4 py-2 rounded-lg font-medium transition-colors">
              <Key className="w-4 h-4" />
              Admin Panel
            </Link>
          )}
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-border text-white">
            <ShoppingBag className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Your Library</h2>
          </div>

          {purchasedProducts.length === 0 ? (
            <div className="text-center py-16 bg-background rounded-xl border border-border">
              <ShoppingBag className="w-16 h-16 text-gray-700 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-300">Your library is empty</h3>
              <p className="text-gray-500 mt-2 mb-6 max-w-md mx-auto">
                You haven't purchased any expansion packs or courses yet. Explore our store to find premium tools for your worship team.
              </p>
              <Link
                href="/store"
                className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors"
              >
                Explore Store
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {purchasedProducts.map((product: any) => (
                <div key={product._id} className="bg-background rounded-xl border border-border p-5 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-primary tracking-wider uppercase px-2 py-1 bg-primary/10 rounded">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{product.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 flex-1 line-clamp-2">{product.description}</p>
                  
                  {product.category === "Course" ? (
                    <Link
                      href={`/courses/${product._id}`}
                      className="w-full inline-flex justify-center items-center gap-2 bg-primary/10 text-primary border border-primary hover:bg-primary hover:text-primary-foreground py-2.5 rounded-lg font-bold transition-colors"
                    >
                      <PlayCircle className="w-5 h-5" />
                      Watch Course
                    </Link>
                  ) : (
                    <a
                      href={product.fileUrl} // Download directly or go to an API endpoint
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex justify-center items-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-colors"
                    >
                      <Download className="w-5 h-5" />
                      Download Files
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
