// app/products/[id]/layout.js (or page.js)

import { BASE_API_URL } from "@/utils/static";

export async function generateMetadata({ params }) {
  try {
    const id = params.id;
    const res = await fetch(`${BASE_API_URL}api/user/products/${id}/`, {
      cache: 'no-store'
    });

    if (!res.ok) {
      return {
        title: 'Product Not Found | Gamer Bytes',
        description: 'The requested gaming product could not be found.',
        robots: {
          index: false,
          follow: false
        }
      };
    }

    const data = await res.json();

    // Construct product URL
    const productUrl = `https://gamerbytes.us/products/${id}`;
    
    // Create optimized description
    const productDescription = data.description 
      ? `${data.description.substring(0, 157)}... Get the best price for gamers.`
      : `Buy ${data.title} at the best price for gaming sessions. Fast delivery available.`;

    // Prepare Open Graph images
    const ogImages = data.images?.[0] 
      ? [
          {
            url: data.images[0],
            width: 800,
            height: 600,
            alt: data.title,
          }
        ]
      : [
          {
            url: '/og-gaming-product.jpg',
            width: 800,
            height: 600,
            alt: 'Gamer Bytes Product',
          }
        ];

    return {
      title: `${data.title} | Gamer Bytes`,
      description: productDescription,
      keywords: `gaming ${data.title}, gamer snacks, esports nutrition, gaming accessories, ${data.category_detail?.name || 'gaming products'}`,
      openGraph: {
        title: data.title,
        description: productDescription,
        url: productUrl,
        siteName: "Gamer Bytes",
        images: ogImages,
        type: 'website',
        // Additional product properties for gaming context
        product: {
          brand: "Gamer Bytes",
          availability: data.available_stock ? 'in stock' : 'out of stock',
          price: {
            amount: data.discounted_price || data.price,
            currency: 'USD'
          },
          category: data.category_detail?.name || 'Gaming'
        }
      },
      twitter: {
        card: 'summary_large_image',
        title: data.title,
        description: productDescription,
        images: data.images?.[0] || '/twitter-gaming-product.jpg',
        creator: '@gamerbytes',
      },
      alternates: {
        canonical: productUrl,
      },
      robots: {
        index: true,
        follow: true,
      },
      // Additional product-specific meta tags for gaming products
      other: {
        'product:brand': 'Gamer Bytes',
        'product:availability': data.available_stock ? 'in stock' : 'out of stock',
        'product:price:amount': data.discounted_price || data.price,
        'product:price:currency': 'USD',
        'product:category': data.category_detail?.name || 'Gaming',
      }
    };
  } catch (error) {
    return {
      title: 'Product Details | Gamer Bytes',
      description: 'View gaming product details, prices, and availability for your gaming setup.',
      robots: {
        index: false,
        follow: false
      }
    };
  }
}

export default function Layout({ children }) {
  return <>{children}</>;
}