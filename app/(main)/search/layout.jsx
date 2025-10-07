// app/search/layout.js
export async function generateMetadata({ params }) {
  const param = await params
  const {q} = param
  const searchQuery = q || '';

  console.log(param)
  
  const keywords = searchQuery 
    ? `Gamer Bytes, gaming snacks, energy drinks, esports nutrition, ${searchQuery}, gaming search, find snacks`
    : 'Gamer Bytes, search gaming snacks, energy drinks, esports nutrition, gaming supplements';

  return {
    title: searchQuery ? `Search Results for "${searchQuery}" - Gamer Bytes` : 'Search Gaming Snacks - Gamer Bytes',
    description: searchQuery 
      ? `Find the best gaming snacks and energy drinks for "${searchQuery}" at Gamer Bytes. Premium gaming nutrition delivered fast.`
      : 'Search our premium gaming snacks, energy drinks, and gaming nutrition products at Gamer Bytes.',
    keywords: keywords,
    openGraph: {
      title: searchQuery ? `Search Results for "${searchQuery}" - Gamer Bytes` : 'Search Gaming Snacks - Gamer Bytes',
      description: searchQuery 
        ? `Find the best gaming snacks for "${searchQuery}"`
        : 'Search our premium gaming snacks and energy drinks',
      url: searchQuery 
        ? `https://gamerbytes.us/search?q=${encodeURIComponent(searchQuery)}` 
        : 'https://gamerbytes.us/search',
      siteName: "Gamer Bytes",
      images: [
        {
          url: "/og-search.jpg",
          width: 1200,
          height: 630,
          alt: "Gamer Bytes Search",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: searchQuery ? `Search Results for "${searchQuery}" - Gamer Bytes` : 'Search Gaming Snacks - Gamer Bytes',
      description: searchQuery 
        ? `Find the best gaming snacks for "${searchQuery}"`
        : 'Search our premium gaming snacks and energy drinks',
      images: ["/twitter-search.jpg"],
    },
    robots: {
      index: false,
      follow: true,
    },
    metadataBase: new URL('https://gamerbytes.us'),
  }
}

export default function SearchLayout({ children }) {
  return <>{children}</>
}