'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ProductVariant } from '@/types';

export interface CartItem {
    productId: string;
    name: string;
    variant: ProductVariant;
    quantity: number;
    price: number;
    image: string;
}

interface CartStore {
    items: CartItem[];
    coupon: {
        code: string;
        discountAmount: number;
        type?: string;
    } | null;
    addItem: (item: CartItem) => void;
    removeItem: (productId: string, variantSku: string) => void;
    updateQuantity: (productId: string, variantSku: string, quantity: number) => void;
    applyCoupon: (coupon: { code: string; discountAmount: number; type?: string }) => void;
    removeCoupon: () => void;
    clearCart: () => void;
    getTotalItems: () => number;
    getTotalPrice: () => number;
}

export const useCart = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            coupon: null,

            addItem: (newItem) => {
                const { items } = get();
                const existingItemIndex = items.findIndex(
                    (item) => item.productId === newItem.productId && item.variant.sku === newItem.variant.sku
                );

                if (existingItemIndex > -1) {
                    const updatedItems = [...items];
                    updatedItems[existingItemIndex].quantity += newItem.quantity;
                    set({ items: updatedItems });
                } else {
                    set({ items: [...items, newItem] });
                }
            },

            removeItem: (productId, variantSku) => {
                set((state) => ({
                    items: state.items.filter(
                        (item) => !(item.productId === productId && item.variant.sku === variantSku)
                    ),
                }));
            },

            updateQuantity: (productId, variantSku, quantity) => {
                set((state) => ({
                    items: state.items.map((item) =>
                        item.productId === productId && item.variant.sku === variantSku
                            ? { ...item, quantity: Math.max(1, quantity) }
                            : item
                    ),
                }));
            },

            applyCoupon: (coupon) => set({ coupon }),
            removeCoupon: () => set({ coupon: null }),
            clearCart: () => set({ items: [], coupon: null }),

            getTotalItems: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },

            getTotalPrice: () => {
                const subtotal = get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
                const discount = get().coupon?.discountAmount || 0;
                return Math.max(0, subtotal - discount);
            },
        }),
        {
            name: 'gramathu-glow-cart',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
