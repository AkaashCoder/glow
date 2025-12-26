"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Truck, Heart, Star, Leaf, Check } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Enhanced Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-green-50 to-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.12)_0%,transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(52,211,153,0.12)_0%,transparent_50%)]" />
        </div>

        {/* Animated Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        </div>

        <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16 relative z-10 py-20 md:py-24">
          <div className="max-w-5xl mx-auto text-center space-y-12 md:space-y-14">
            {/* Logo */}
            <div className="flex justify-center mb-8 animate-fade-in">
              <div className="relative group">
                {/* Glow effect behind logo */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
                {/* Logo container */}
                <div className="relative w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 bg-white rounded-full p-4 shadow-2xl border-4 border-green-100 group-hover:border-green-200 transition-all group-hover:scale-105">
                  <img
                    src="/images/Logo.png"
                    alt="Gramathu Glow Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-6 py-3 rounded-full text-sm font-bold shadow-lg shadow-green-100/50 border border-green-200/50">
              <Sparkles className="w-4 h-4 text-green-600" />
              <span>100% Natural • Village Sourced • Zero Chemicals</span>
            </div>

            {/* Enhanced Main Heading */}
            <div className="space-y-6 md:space-y-8">
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-gray-900 leading-none tracking-tight">
                Ancient Secrets
                <span className="block mt-3">
                  for{" "}
                  <span className="relative inline-block">
                    <span className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 blur-2xl opacity-30" />
                    <span className="relative bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 bg-clip-text text-transparent">
                      Modern Glow
                    </span>
                  </span>
                </span>
              </h1>

              <p className="text-xl sm:text-2xl md:text-3xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
                Discover pure, village-sourced natural beauty products crafted with traditional wisdom
              </p>
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 md:gap-6 justify-center items-center pt-8 md:pt-10">
              <Link
                href="/products"
                className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-10 py-5 rounded-full text-lg font-bold transition-all hover:scale-105 shadow-xl shadow-green-600/25 hover:shadow-2xl hover:shadow-green-600/40"
              >
                <Leaf className="w-5 h-5" />
                <span>Shop Collection</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/categories"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-900 px-10 py-5 rounded-full text-lg font-bold transition-all border-2 border-gray-200 hover:border-gray-300 shadow-lg hover:shadow-xl"
              >
                Browse Categories
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Enhanced Social Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-8 pt-12 md:pt-14">
              <div className="flex items-center gap-4 bg-white/60 backdrop-blur-sm px-6 py-4 rounded-2xl border border-gray-200/50 shadow-lg">
                <div className="flex -space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 border-2 border-white shadow-md" />
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 border-2 border-white shadow-md" />
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 border-2 border-white shadow-md" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-black text-gray-900">10,000+</p>
                  <p className="text-sm text-gray-600 font-medium">Happy Customers</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm px-6 py-4 rounded-2xl border border-gray-200/50 shadow-lg">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-2xl font-black text-gray-900">4.9</p>
                  <p className="text-sm text-gray-600 font-medium">Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-gray-400 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-gray-600 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-16 md:py-20 lg:py-24 xl:py-28 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            <div className="group relative text-center p-10 rounded-3xl hover:bg-gradient-to-br hover:from-green-50 hover:to-emerald-50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Shield className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3">100% Natural</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Zero chemicals, pure ingredients sourced directly from village farms</p>
            </div>
            <div className="group relative text-center p-10 rounded-3xl hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Truck className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3">Free Shipping</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Fast delivery on orders over ₹499 across India</p>
            </div>
            <div className="group relative text-center p-10 rounded-3xl hover:bg-gradient-to-br hover:from-pink-50 hover:to-rose-50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-100 to-rose-100 rounded-3xl mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Heart className="w-10 h-10 text-pink-600" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3">30-Day Returns</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Complete satisfaction guaranteed or your money back</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-20 lg:py-24 xl:py-32 bg-gradient-to-b from-white via-green-50/30 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05)_0%,transparent_70%)]" />

        <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="text-center mb-16 md:mb-20 lg:mb-24">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-5 py-2.5 rounded-full text-sm font-bold mb-6">
              <Sparkles className="w-4 h-4" />
              Our Collection
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-gray-900 mb-6 tracking-tight">
              Explore Categories
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Authentic products curated from traditional village recipes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {[
              {
                title: "Skin Care",
                description: "Ancient herbal remedies for radiant, glowing skin",
                gradient: "from-amber-500 via-orange-500 to-red-500",
                link: "/products?category=Skin Care",
                features: ["Anti-aging formulas", "Deep nourishment", "Natural radiance"]
              },
              {
                title: "Hair Care",
                description: "Traditional formulas for strong, lustrous hair",
                gradient: "from-green-500 via-emerald-500 to-teal-500",
                link: "/products?category=Hair Care",
                features: ["Promotes growth", "Prevents hair fall", "Adds natural shine"]
              },
              {
                title: "Body Wellness",
                description: "Complete body care with nature's best ingredients",
                gradient: "from-purple-500 via-pink-500 to-rose-500",
                link: "/products?category=Body Wellness",
                features: ["Detoxifying blends", "Deep moisturizing", "Natural healing"]
              }
            ].map((category, index) => (
              <Link
                key={index}
                href={category.link}
                className="group relative overflow-hidden rounded-[2.5rem] aspect-[4/5] flex flex-col justify-end p-10 hover:scale-105 transition-all duration-500 shadow-2xl hover:shadow-3xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 transition-all duration-500" />

                {/* Decorative blur */}
                <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />

                <div className="relative z-10 text-white space-y-5">
                  <h3 className="text-4xl md:text-5xl font-black group-hover:scale-105 transition-transform origin-left">
                    {category.title}
                  </h3>
                  <p className="text-white/90 text-lg leading-relaxed">
                    {category.description}
                  </p>

                  {/* Feature list */}
                  <div className="space-y-2">
                    {category.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-white/80 text-sm">
                        <Check className="w-4 h-4" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 font-bold text-lg group-hover:gap-5 transition-all pt-2">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-6 h-6" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12 md:mt-16 lg:mt-20">
            <Link
              href="/categories"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-12 py-6 rounded-full text-xl font-bold transition-all hover:scale-105 shadow-xl shadow-green-600/25"
            >
              View All Categories
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-24 lg:py-28 xl:py-32 bg-gradient-to-br from-green-600 via-emerald-600 to-green-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.08)_0%,transparent_50%)]" />

        <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-10 md:space-y-12">
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight">
              Ready to Experience
              <span className="block mt-2 text-green-100">
                Nature's Glow?
              </span>
            </h2>
            <p className="text-2xl md:text-3xl text-green-50 leading-relaxed max-w-3xl mx-auto font-light">
              Join thousands of satisfied customers who've discovered authentic village beauty secrets
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-4 bg-white text-green-600 hover:bg-gray-50 px-14 py-7 rounded-full text-2xl font-bold transition-all hover:scale-110 shadow-2xl hover:shadow-3xl"
            >
              Start Shopping
              <ArrowRight className="w-7 h-7" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
