import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Package, ShoppingCart, Users, TrendingUp, DollarSign, Eye } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { phones } from "@/data/phones";
import { mockOrders } from "@/data/orders";

const AdminDashboard = () => {
  const totalRevenue = mockOrders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = mockOrders.filter((o) => o.status === "pending").length;
  const totalProducts = phones.length;
  const totalOrders = mockOrders.length;

  const stats = [
    { label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, color: "text-green-500" },
    { label: "Total Orders", value: totalOrders, icon: ShoppingCart, color: "text-primary" },
    { label: "Pending Orders", value: pendingOrders, icon: TrendingUp, color: "text-yellow-500" },
    { label: "Total Products", value: totalProducts, icon: Package, color: "text-accent" },
  ];

  const quickLinks = [
    { label: "Manage Phones", path: "/admin/phones", icon: Package },
    { label: "Manage Orders", path: "/admin/orders", icon: ShoppingCart },
    { label: "Manage Brands", path: "/admin/brands", icon: Users },
  ];

  const recentOrders = mockOrders.slice(0, 5);

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - SunteangPhone</title>
      </Helmet>
      <Layout>
        <div className="container py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Overview of your store</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-bold mt-1">{stat.value}</p>
                      </div>
                      <stat.icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-smooth"
                  >
                    <link.icon className="h-5 w-5 text-primary" />
                    <span className="font-medium">{link.label}</span>
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Recent Orders */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Recent Orders</CardTitle>
                <Link to="/admin/orders" className="text-sm text-primary hover:underline">View all</Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.customerName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${order.total}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          order.status === "completed" ? "bg-green-100 text-green-700" :
                          order.status === "confirmed" ? "bg-blue-100 text-blue-700" :
                          "bg-yellow-100 text-yellow-700"
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Selling */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Top Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {phones.slice(0, 4).map((phone) => (
                  <div key={phone.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <img src={phone.image} alt={phone.name} className="h-12 w-12 rounded-lg object-cover" />
                    <div>
                      <p className="font-medium text-sm">{phone.name}</p>
                      <p className="text-sm text-muted-foreground">${phone.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </Layout>
    </>
  );
};

export default AdminDashboard;
