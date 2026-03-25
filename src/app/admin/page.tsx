import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import connectToDatabase from "@/lib/mongodb";
import { User } from "@/models/User";
import { Product } from "@/models/Product";
import { Order } from "@/models/Order";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user || session.user.role !== "admin") {
    redirect("/dashboard");
  }

  await connectToDatabase();
  
  // Fetch data in parallel
  const [products, orders, users] = await Promise.all([
    Product.find({}).sort({ createdAt: -1 }).lean(),
    Order.find({}).populate("user", "name email").sort({ createdAt: -1 }).lean(),
    User.find({}).sort({ createdAt: -1 }).lean()
  ]);

  // MongoDB documents need stringification for deeply nested ObjectId before passing to Client Components in App Router
  const serializedProducts = products.map(p => ({...p, _id: p._id.toString()}));
  const serializedOrders = orders.map(o => ({...o, _id: o._id.toString(), user: {...(o.user as any), _id: (o.user as any)?._id?.toString()}}));
  const serializedUsers = users.map(u => ({...u, _id: u._id.toString()}));

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
            Administrator <span className="text-primary">Panel</span>
          </h1>
          <p className="text-gray-400">
            Manage your digital products, view customer orders, and handle user accounts.
          </p>
        </div>

        <AdminDashboard 
          products={serializedProducts} 
          orders={serializedOrders} 
          users={serializedUsers} 
        />
      </div>
    </div>
  );
}
