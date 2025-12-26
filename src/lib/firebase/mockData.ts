import { Product, BlogPost } from '@/types';
import { REAL_PRODUCTS } from './seedProducts';

export const MOCK_PRODUCTS: Product[] = REAL_PRODUCTS;

export const MOCK_BLOG_POSTS: BlogPost[] = [
    {
        postId: '1',
        id: '1',
        slug: 'the-magic-of-nalangu-maavu',
        title: 'The Magic of Nalangu Maavu: Why Our Grandmother Used It',
        excerpt: 'Discover why this ancient bathing powder is superior to any modern soap for glowing skin.',
        content: `
            <p>For centuries, women in South Indian villages have ignored chemical soaps in favor of something much more powerful and natural: Nalangu Maavu.</p>
            <p>This ancient herbal bath powder is a blend of over 12 organic ingredients, each chosen for its specific skin-healing properties. From the cooling effects of Vetiver to the antibacterial power of Wild Turmeric, it's a complete skincare routine in a single pouch.</p>
            <h3>Key Benefits:</h3>
            <ul>
                <li>Prevents skin infections and body odor</li>
                <li>Gently exfoliates dead skin cells</li>
                <li>Gives a natural golden glow to the skin</li>
                <li>Safe for all ages, including infants</li>
            </ul>
            <p>At Gramathu Glow, we hand-grind these herbs just like our ancestors did, ensuring every pouch carries the authentic wisdom of the village.</p>
        `,
        featuredImage: '/images/products/bath-powder.png',
        author: 'Paati Ammal',
        category: 'Skin Wisdom',
        tags: ['Traditional', 'Skincare', 'Herbal'],
        publishedAt: new Date('2025-10-01'),
        updatedAt: new Date('2025-10-01'),
        isActive: true,
        isPublished: true,
        views: 1250
    },
    {
        postId: '2',
        id: '2',
        slug: 'saffron-serum-benefits',
        title: 'Saffron: The Golden Secret to Ageless Beauty',
        excerpt: 'How our pure saffron-infused face oil transforms tired skin into a radiant masterpiece.',
        content: `
            <p>Saffron isn't just for cooking; it's the most expensive and potent cosmetic herb in the world. But why is it special?</p>
            <p>Our Pure Saffron Face Oil is made by infusing hand-picked Kashmiri saffron strands in cold-pressed oils. This slow infusion process ensures that the antioxidants and minerals are fully absorbed into the oil.</p>
            <h3>How to use:</h3>
            <p>Apply 2-3 drops before bedtime. Massage in upward strokes and let the golden goodness work its magic overnight. You'll wake up with a glow that no chemical highlight can match.</p>
        `,
        featuredImage: '/images/products/saffron-oil.png',
        author: 'Arjun K.',
        category: 'Product Spotlight',
        tags: ['Saffron', 'Glow', 'Night Routine'],
        publishedAt: new Date('2025-10-15'),
        updatedAt: new Date('2025-10-15'),
        isActive: true,
        isPublished: true,
        views: 840
    },
    {
        postId: '3',
        id: '3',
        slug: 'winter-hair-care-ritual',
        title: 'Ancient Rituals for Strong Hair This Winter',
        excerpt: 'Protect your tresses from the dry cold using the Herbal Hair Growth Decoction.',
        content: `
            <p>Winter can be harsh on your scalp. Dryness leads to dandruff, and dandruff leads to hair fall. The village solution? A deep herbal decoction.</p>
            <p>Using our Herbal Hair Growth Decoction twice a week provides the scalp with the moisture and nutrients it needs to withstand the cold. Amla and Hibiscus act as natural conditioners, leaving your hair soft and shiny.</p>
        `,
        featuredImage: '/images/products/hair-decoction.png',
        author: 'Laxmi Devi',
        category: 'Hair Care',
        tags: ['Winter', 'Hair Growth', 'Decoction'],
        publishedAt: new Date('2025-11-01'),
        updatedAt: new Date('2025-11-01'),
        isActive: true,
        isPublished: true,
        views: 620
    }
];
