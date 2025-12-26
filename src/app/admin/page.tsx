import React from 'react';
import {
    TrendingUp,
    ShoppingBag,
    Users,
    DollarSign
} from 'lucide-react';

export default function AdminDashboard() {
    const stats = [
        { name: 'Total Sales', value: '₹45,231', icon: DollarSign, color: 'text-blue-600', bg: 'bg-blue-100' },
        { name: 'Total Orders', value: '124', icon: ShoppingBag, color: 'text-green-600', bg: 'bg-green-100' },
        { name: 'New Customers', value: '45', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
        { name: 'Growth', value: '+12.5%', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
                <p className="text-gray-600 text-sm">Welcome back to your store's performance summary.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                        <div className={`p-3 rounded-lg ${stat.bg}`}>
                            <stat.icon className={`h-6 w-6 ${stat.color}`} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Orders Table - Placeholder */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b">
                    <h3 className="font-bold text-gray-800">Recent Orders</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600 uppercase text-[10px] font-bold tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Order ID</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 italic text-gray-400">
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                    No orders found yet.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
