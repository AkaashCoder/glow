import { logEvent } from 'firebase/analytics';
import { analytics } from '@/lib/firebase/config';

export const trackEcomEvent = (eventName: string, params: any) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', eventName, params);
    }

    // Also log to Firebase Analytics if available
    if (analytics) {
        logEvent(analytics, eventName, params);
    }
};

export const trackAddToCart = (product: any, quantity: number) => {
    trackEcomEvent('add_to_cart', {
        currency: 'INR',
        value: product.price * quantity,
        items: [
            {
                item_id: product.productId,
                item_name: product.name,
                price: product.price,
                quantity: quantity,
            },
        ],
    });
};

export const trackBeginCheckout = (cart: any[]) => {
    trackEcomEvent('begin_checkout', {
        currency: 'INR',
        value: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
        items: cart.map(item => ({
            item_id: item.productId,
            item_name: item.name,
            price: item.price,
            quantity: item.quantity
        }))
    });
};

export const trackPurchase = (order: any) => {
    trackEcomEvent('purchase', {
        transaction_id: order.id,
        value: order.total,
        currency: 'INR',
        items: order.items.map((item: any) => ({
            item_id: item.productId,
            item_name: item.itemName,
            price: item.price,
            quantity: item.quantity
        }))
    });
};
