// app/category/[categoryName]/layout.js
export async function generateMetadata({ params }) {
  const { category: categoryName } = await params;
  
  const formattedCategory = categoryName
    .replace(/-/g, ' ')
    .replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());

  const keywords = `Gamer Bytes, gaming snacks, energy drinks, esports nutrition, gaming supplements, ${formattedCategory.toLowerCase()}, gaming fuel, performance snacks`;

  return {
    title: `${formattedCategory} - Gaming Snacks & Energy Drinks | Gamer Bytes`,
    description: `Browse our premium ${formattedCategory.toLowerCase()} collection at Gamer Bytes. Find the perfect ${formattedCategory.toLowerCase()} for your gaming sessions and esports performance.`,
    keywords: keywords,
    openGraph: {
      title: `${formattedCategory} - Gaming Snacks | Gamer Bytes`,
      description: `Browse our premium ${formattedCategory.toLowerCase()} collection for gamers`,
      url: `https://gamerbytes.us/category/${categoryName}`,
      siteName: "Gamer Bytes",
      images: [
        {
          url: `/og-${categoryName}.jpg`,
          width: 1200,
          height: 630,
          alt: `${formattedCategory} - Gamer Bytes`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${formattedCategory} - Gaming Snacks | Gamer Bytes`,
      description: `Browse our premium ${formattedCategory.toLowerCase()} collection for gamers`,
      images: [`/twitter-${categoryName}.jpg`],
    },
    robots: {
      index: true,
      follow: true,
    },
    metadataBase: new URL('https://gamerbytes.us'),
  }
}

export default function CategoryLayout({ children }) {
  return <>{children}</>
}