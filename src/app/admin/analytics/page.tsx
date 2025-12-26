'use client';

import React, { useEffect, useState } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import { TrendingUp, ShoppingBag, Users, IndianRupee, ArrowUpRight, ArrowDownRight, Loader2 } from 'lucide-react';

const data = [
    { name: 'Mon', sales: 4000, orders: 24, customers: 18 },
    { name: 'Tue', sales: 3000, orders: 13, customers: 11 },
    { name: 'Wed', sales: 2000, orders: 98, customers: 82 },
    { name: 'Thu', sales: 2780, orders: 39, customers: 31 },
    { name: 'Fri', sales: 1890, orders: 48, customers: 41 },
    { name: 'Sat', sales: 2390, orders: 38, customers: 30 },
    { name: 'Sun', sales: 3490, orders: 43, customers: 35 },
];

const categoryData = [
    { name: 'Skin Care', value: 400 },
    { name: 'Hair Care', value: 300 },
    { name: 'Wellness', value: 200 },
];

const COLORS = ['#15803d', '#16a34a', '#4ade80', '#bbf7d0'];

export default function AnalyticsDashboard() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setLoading(false), 1000);
    }, []);

    const stats = [
        { label: 'Total Sales', value: '₹1,28,450', change: '+12.5%', icon: IndianRupee, color: 'bg-green-50 text-green-700' },
        { label: 'Total Orders', value: '345', change: '+8.2%', icon: ShoppingBag, color: 'bg-blue-50 text-blue-700' },
        { label: 'New Customers', value: '89', change: '+24.1%', icon: Users, color: 'bg-purple-50 text-purple-700' },
        { label: 'Growth Rate', value: '18.4%', change: '-2.1%', icon: TrendingUp, color: 'bg-amber-50 text-amber-700' },
    ];

    if (loading) return (
        <div className="p-20 flex flex-col items-center">
            <Loader2 className="h-10 w-10 text-green-700 animate-spin mb-4" />
            <p className="text-gray-500 font-bold italic">Gathering village insights...</p>
        </div>
    );

    return (
        <div className="space-y-10 pb-20">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 leading-tight">Village Statistics</h1>
                    <p className="text-gray-500 font-medium">Tracking the glow of our natural economy.</p>
                </div>
                <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex gap-2">
                    <button className="px-4 py-2 rounded-xl text-xs font-bold text-gray-400 hover:text-green-700 hover:bg-green-50 transition-all">This Week</button>
                    <button className="px-4 py-2 rounded-xl text-xs font-bold bg-green-700 text-white shadow-lg">This Month</button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`p-4 rounded-2xl ${stat.color} group-hover:scale-110 transition-transform`}>
                                <stat.icon size={24} />
                            </div>
                            <div className={`flex items-center gap-1 text-xs font-black ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                                {stat.change}
                                {stat.change.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                            </div>
                        </div>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                        <h3 className="text-2xl font-black text-gray-900">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Sales Chart */}
                <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
                    <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
                        Sales Performance
                        <span className="text-[10px] font-bold bg-green-50 text-green-700 px-3 py-1 rounded-full uppercase tracking-tighter">Live</span>
                    </h3>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#15803d" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#15803d" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 700 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 700 }}
                                    tickFormatter={(value) => `₹${value / 1000}k`}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '15px' }}
                                    itemStyle={{ fontWeight: 800 }}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#15803d" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pie Chart / Distribution */}
                <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
                    <h3 className="text-xl font-black text-gray-900 mb-8">Category Mix</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-8 space-y-4">
                        {categoryData.map((item, i) => (
                            <div key={i} className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                                    <span className="text-sm font-bold text-gray-600">{item.name}</span>
                                </div>
                                <span className="text-sm font-black text-gray-900">{((item.value / 900) * 100).toFixed(0)}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Orders Bar Chart */}
            <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
                <h3 className="text-xl font-black text-gray-900 mb-8">Order Volume Trend</h3>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 700 }}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 700 }}
                            />
                            <Tooltip
                                cursor={{ fill: '#f9fafb' }}
                                contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                            />
                            <Bar dataKey="orders" fill="#15803d" radius={[10, 10, 10, 10]} barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
