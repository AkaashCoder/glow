import { Product } from '@/types';

export const REAL_PRODUCTS: Product[] = [
    {
        productId: 'saffron-face-oil',
        name: 'Pure Saffron Face Oil',
        description: 'A luxurious blend of premium saffron strands and 12 cold-pressed oils. Hand-infused for 21 days to provide a radiant, natural glow and even skin tone.',
        category: 'Face Care',
        ingredients: 'Kashmiri Saffron, Virgin Coconut Oil, Almond Oil, Vitamin E, Lavender Essential Oil, Rosehip Oil.',
        images: ['/images/products/saffron-oil.png'],
        variants: [
            { size: '15ml', quantity: '1 bottle', price: 899, stock: 50, sku: 'GG-SFO-15' },
            { size: '30ml', quantity: '1 bottle', price: 1599, stock: 30, sku: 'GG-SFO-30' }
        ],
        basePrice: 999,
        discount: 10,
        finalPrice: 899,
        isActive: true,
        isFeatured: true,
        tags: ['glow', 'organic', 'luxury'],
        averageRating: 4.9,
        totalReviews: 124,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        productId: 'hair-growth-decoction',
        name: 'Herbal Hair Growth Decoction',
        description: 'Ancient village recipe using 18 rare herbs. Strengthens roots, prevents hair fall, and promotes thick, voluminous growth.',
        category: 'Hair Care',
        ingredients: 'Neem, Amla, Bhringraj, Brahmi, Hibiscus, Fenugreek, Virgin Coconut Oil.',
        images: ['/images/products/hair-decoction.png'],
        variants: [
            { size: '100ml', quantity: '1 bottle', price: 549, stock: 100, sku: 'GG-HRD-100' },
            { size: '200ml', quantity: '1 bottle', price: 999, stock: 60, sku: 'GG-HRD-200' }
        ],
        basePrice: 599,
        discount: 8,
        finalPrice: 549,
        isActive: true,
        isFeatured: true,
        tags: ['hairfall', 'growth', 'traditional'],
        averageRating: 4.8,
        totalReviews: 89,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        productId: 'honey-rose-mask',
        name: 'Wild Honey & Rose Glow Mask',
        description: 'Directly sourced forest honey mixed with sundried rose petals. Deeply hydrates and brightens dull skin instantly.',
        category: 'Face Care',
        ingredients: 'Raw Forest Honey, Sundried Damask Rose Petals, Aloe Vera Pulp, Kaolin Clay.',
        images: ['/images/products/honey-rose-mask.png'],
        variants: [
            { size: '50g', quantity: '1 jar', price: 449, stock: 75, sku: 'GG-HRM-50' }
        ],
        basePrice: 499,
        discount: 10,
        finalPrice: 449,
        isActive: true,
        isFeatured: false,
        tags: ['hydration', 'brightening'],
        averageRating: 4.7,
        totalReviews: 56,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        productId: 'traditional-bath-powder',
        name: 'Nalangu Maavu Bath Powder',
        description: 'The ultimate substitute for soap. A coarse herbal blend used for centuries in Tamil villages for crystal clear skin.',
        category: 'Body Care',
        ingredients: 'Green Gram, Vetiver, Rose Petals, Senna, Wild Turmeric, Poolankilangu.',
        images: ['/images/products/bath-powder.png'],
        variants: [
            { size: '200g', quantity: '1 pouch', price: 299, stock: 200, sku: 'GG-TBP-200' },
            { size: '500g', quantity: '1 pouch', price: 699, stock: 150, sku: 'GG-TBP-500' }
        ],
        basePrice: 349,
        discount: 14,
        finalPrice: 299,
        isActive: true,
        isFeatured: true,
        tags: ['soap-free', 'traditional', 'bodycare'],
        averageRating: 4.9,
        totalReviews: 312,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        productId: 'virgin-coconut-oil',
        name: 'Virgin Cold-Pressed Coconut Oil',
        description: 'Extracted from the freshest coconuts of Pollachi. Pure, edible grade, and perfect for skin and hair health.',
        category: 'Hair Care',
        ingredients: '100% Cold-Pressed Virgin Coconut Oil.',
        images: ['/images/products/coconut-oil.png'],
        variants: [
            { size: '250ml', quantity: '1 bottle', price: 249, stock: 120, sku: 'GG-VCO-250' },
            { size: '500ml', quantity: '1 bottle', price: 449, stock: 80, sku: 'GG-VCO-500' }
        ],
        basePrice: 249,
        discount: 0,
        finalPrice: 249,
        isActive: true,
        isFeatured: false,
        tags: ['pure', 'multipurpose'],
        averageRating: 4.6,
        totalReviews: 45,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        productId: 'aloe-neem-gel',
        name: 'Aloe Vera & Neem Healing Gel',
        description: 'Soothing relief for sunburnt or acne-prone skin. Antiseptic properties of neem combined with cooling aloe vera.',
        category: 'Face Care',
        ingredients: 'Fresh Aloe Vera Juice, Neem Extract, Tea Tree Oil, Base Gel (Carbomer-free).',
        images: ['/images/products/aloe-neem-gel.png'],
        variants: [
            { size: '100g', quantity: '1 jar', price: 349, stock: 90, sku: 'GG-ANG-100' }
        ],
        basePrice: 399,
        discount: 12,
        finalPrice: 349,
        isActive: true,
        isFeatured: false,
        tags: ['acne', 'healing', 'aloe'],
        averageRating: 4.8,
        totalReviews: 67,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        productId: 'sandalwood-cream',
        name: 'Sandalwood Brightening Cream',
        description: 'Infused with real Mysore Sandalwood oil. Reduces pigmentation and provides a creamy, matte finish.',
        category: 'Face Care',
        ingredients: 'Sandalwood Oil, Saffron, Cocoa Butter, Jojoba Oil.',
        images: ['/images/products/sandalwood-cream.png'],
        variants: [
            { size: '50g', quantity: '1 jar', price: 699, stock: 40, sku: 'GG-SBC-50' }
        ],
        basePrice: 799,
        discount: 12,
        finalPrice: 699,
        isActive: true,
        isFeatured: true,
        tags: ['brightening', 'sandalwood'],
        averageRating: 4.9,
        totalReviews: 34,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        productId: 'ancient-turmeric-scrub',
        name: 'Ancient Turmeric Body Scrub',
        description: 'A powerful detoxifying scrub using wild turmeric and volcanic powder. Removes dead skin and prevents tan.',
        category: 'Body Care',
        ingredients: 'Wild Turmeric, Walnut Shell Powder, Volcanic Ash, Essential Oils.',
        images: ['/images/products/turmeric-scrub.png'],
        variants: [
            { size: '100g', quantity: '1 jar', price: 399, stock: 65, sku: 'GG-ATS-100' }
        ],
        basePrice: 449,
        discount: 11,
        finalPrice: 399,
        isActive: true,
        isFeatured: false,
        tags: ['scrub', 'detox', 'turmeric'],
        averageRating: 4.7,
        totalReviews: 48,
        createdAt: new Date(),
        updatedAt: new Date()
    }
];
