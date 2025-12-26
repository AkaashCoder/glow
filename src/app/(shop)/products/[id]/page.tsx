import { Metadata } from 'next';
import { getProductById } from '@/lib/firebase/products';
import { MOCK_PRODUCTS } from '@/lib/firebase/mockData';
import ProductDetailClient from '@/app/(shop)/products/[id]/ProductDetailClient';

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    let product = await getProductById(id);

    if (!product) {
        product = MOCK_PRODUCTS.find(p => p.productId === id) || null;
    }

    if (!product) {
        return {
            title: 'Product Not Found - Gramathu Glow',
        };
    }

    return {
        title: `${product.name} - Gramathu Glow`,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            images: [product.images[0]],
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: product.name,
            description: product.description,
            images: [product.images[0]],
        },
    };
}

export default async function ProductDetailPage({ params }: Props) {
    const { id } = await params;
    return <ProductDetailClient id={id} />;
}
