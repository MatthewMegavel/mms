import { Play, ShoppingCart, Filter } from "lucide-react";
import connectToDatabase from "@/lib/mongodb";
import { Product } from "@/models/Product";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function StorePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  await connectToDatabase();
  const resolvedParams = await searchParams;
  const filterCategory = resolvedParams.category;

  const query = filterCategory ? { category: filterCategory } : {};
  const products = await Product.find(query).sort({ createdAt: -1 });

  const categories = ["All", "Style", "Pack", "Tone"];

  return (
    <div className="min-h-screen bg-background text-white">
      {/* Header */}
      <div className="bg-card border-b border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            Digital <span className="text-primary">Store</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Browse our collection of premium Yamaha expansion packs, authentic Indian styles, and high-quality tones designed for worship.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-white font-semibold">
                <Filter className="w-5 h-5 text-primary" />
                <h3>Categories</h3>
              </div>
              <ul className="space-y-3">
                {categories.map((cat) => (
                  <li key={cat}>
                    <Link
                      href={cat === "All" ? "/store" : `/store?category=${cat}`}
                      className={`block px-3 py-2 rounded-lg transition-colors ${
                        (filterCategory === cat) || (!filterCategory && cat === "All")
                          ? "bg-primary text-primary-foreground font-medium"
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {cat}s
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {products.length === 0 ? (
              <div className="text-center py-20 bg-card rounded-xl border border-border">
                <ShoppingCart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-300">No products found</h3>
                <p className="text-gray-500 mt-2">Check back later for new additions to our store.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div
                    key={product._id.toString()}
                    className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-[0_0_20px_rgba(212,175,55,0.1)] transition-all flex flex-col"
                  >
                    <div className="h-48 bg-gray-900 relative flex items-center justify-center">
                      {/* Placeholder for Cover Image. Could be an img tag if product.coverImageUrl exists */}
                      {product.coverImageUrl ? (
                        <img
                          src={product.coverImageUrl}
                          alt={product.title}
                          className="w-full h-full object-cover opacity-60"
                        />
                      ) : (
                        <div className="text-primary/20">
                          <ShoppingCart className="w-16 h-16" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent pointer-events-none"></div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-primary tracking-wider uppercase px-2 py-1 bg-primary/10 rounded">
                          {product.category}
                        </span>
                        <span className="text-lg font-bold text-white">₹{product.price}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{product.title}</h3>
                      <p className="text-gray-400 text-sm mb-6 line-clamp-2 flex-1">
                        {product.description}
                      </p>
                      
                      {/* Audio Player Preview */}
                      {product.demoAudioUrl && (
                        <div className="mb-4 bg-background rounded-lg p-2 border border-border flex items-center gap-3">
                          <button className="p-2 bg-primary/20 rounded-full text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                            <Play className="w-4 h-4 fill-current" />
                          </button>
                          <div className="h-1 bg-border flex-1 rounded-full overflow-hidden">
                            <div className="h-full bg-primary/50 w-1/3"></div>
                          </div>
                          <span className="text-xs text-gray-400 font-mono">0:30</span>
                        </div>
                      )}

                      <Link
                        href={`/checkout/${product._id}`}
                        className="w-full text-center bg-primary text-primary-foreground py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-lg"
                      >
                        Buy Now
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
