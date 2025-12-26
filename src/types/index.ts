export interface User {
    userId: string;
    name: string;
    email: string;
    phone: string;
    profileImage?: string;
    addresses: Address[];
    wishlist: string[];
    createdAt: Date;
    loyaltyPoints: number;
    role?: 'customer' | 'admin';
}

export interface Product {
    productId: string;
    name: string;
    description: string;
    category: string;
    ingredients: string;
    images: string[];
    variants: ProductVariant[];
    basePrice: number;
    discount: number;
    finalPrice: number;
    isActive: boolean;
    isFeatured: boolean;
    tags: string[];
    averageRating: number;
    totalReviews: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface ProductVariant {
    size: string;
    quantity: string;
    price: number;
    stock: number;
    sku: string;
}

export interface Order {
    orderId: string;
    userId: string;
    orderNumber: string;
    items: OrderItem[];
    subtotal: number;
    shippingCharge: number;
    discount: number;
    totalAmount: number;
    shippingAddress: Address;
    paymentMethod: string;
    paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
    paymentId?: string;
    orderStatus: 'placed' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
    trackingNumber?: string;
    estimatedDelivery?: Date;
    actualDelivery?: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface OrderItem {
    productId: string;
    name: string;
    image: string;
    variant: string;
    price: number;
    quantity: number;
}

export interface Address {
    id: string;
    type: 'home' | 'work' | 'other';
    fullAddress: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
}

export interface BlogPost {
    postId: string;
    id?: string;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    featuredImage: string;
    author: string;
    category: string;
    tags: string[];
    publishedAt: any;
    updatedAt?: any;
    isPublished?: boolean;
    isActive?: boolean;
    views: number;
}

declare global {
    interface Window {
        recaptchaVerifier: any;
        grecaptcha: any;
        Razorpay: any;
    }
}
