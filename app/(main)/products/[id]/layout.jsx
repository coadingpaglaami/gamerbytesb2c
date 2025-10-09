// app/products/[id]/layout.js (or page.js)

import { BASE_API_URL } from "@/utils/static";


export async function generateMetadata({ params }) {
  try {
    const id = params.id;
    const res = await fetch(`${BASE_API_URL}api/user/products/${id}/`, {
      cache: 'no-store' // or 'force-cache' depending on your needs
    });

    if (!res.ok) {
      return {
        title: 'Product Not Found',
        description: 'The requested product could not be found.',
      };
    }

    const data = await res.json();

    return {
      title: `${data.title} | Your Store Name`,
      description: data.description || `Buy ${data.title} at the best price`,
      openGraph: {
        title: data.title,
        description: data.description,
        images: data.images?.[0]?.image || [],
        type: 'website', // Changed from 'product' to 'website'
      },
      twitter: {
        card: 'summary_large_image',
        title: data.title,
        description: data.description,
        images: data.images?.[0]?.image || [],
      },
    };
  } catch (error) {
    return {
      title: 'Product | Your Store Name',
      description: 'View product details',
    };
  }
}

export default function Layout({ children }) {
  return <>{children}</>;
}