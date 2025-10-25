// components/GlobalSchema.jsx
"use client";

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const GlobalSchema = () => {
    const pathname = usePathname();
    const [currentUrl, setCurrentUrl] = useState('');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setCurrentUrl(window.location.href);
        }
    }, [pathname]); // Re-run when pathname changes

    // Function to generate breadcrumbs from current URL
    const generateBreadcrumbsFromUrl = (url) => {
        if (!url) return [];
        
        try {
            const urlObj = new URL(url);
            const pathnames = urlObj.pathname.split('/').filter(path => path !== '');
            
            if (pathnames.length === 0) {
                return [{ name: "Home", url: url }];
            }

            const breadcrumbs = [{ name: "Home", url: `${urlObj.origin}/` }];
            
            let accumulatedPath = '';
            pathnames.forEach((path, index) => {
                accumulatedPath += `/${path}`;
                
                // Convert path to readable name
                let name = path
                    .split('-')
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ');
                
                // Special cases for common paths
                if (path === 'products' || path === 'product') name = 'Products';
                if (path === 'category' || path === 'categories') name = 'Categories';
                if (path === 'about') name = 'About Us';
                if (path === 'contact') name = 'Contact';
                if (path === 'cart') name = 'Shopping Cart';
                if (path === 'checkout') name = 'Checkout';
                if (path === 'login') name = 'Login';
                if (path === 'register') name = 'Register';
                if (path === 'profile') name = 'Profile';
                
                breadcrumbs.push({
                    name,
                    url: `${urlObj.origin}${accumulatedPath}`
                });
            });

            return breadcrumbs;
        } catch (error) {
            console.error('Error generating breadcrumbs from URL:', error);
            return [];
        }
    };

    // Get current page type from URL path
    const getPageType = () => {
        if (!pathname) return 'website';
        
        if (pathname.includes('/products/') || pathname.includes('/product/')) return 'product';
        if (pathname === '/about' || pathname.includes('/about')) return 'about';
        if (pathname === '/contact' || pathname.includes('/contact')) return 'contact';
        if (pathname === '/') return 'website';
        return 'website';
    };

    const currentPageType = getPageType();
    const breadcrumbs = generateBreadcrumbsFromUrl(currentUrl);

    // Organization schema - appears on all pages
    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://gamerbytes.us/#organization",
        "name": "Gamer Bytes",
        "alternateName": "GameByte",
        "description": "Gamer Bytes is a digital gaming media company that focuses on news, reviews, and entertainment related to video games. We enhance product reach with AI driven listing and marketing solutions.",
        "url": "https://gamerbytes.us",
        "logo": {
            "@type": "ImageObject",
            "url": "https://gamerbytes.us/logo.png",
            "width": 200,
            "height": 60
        },
        "email": "romer@aidistribution.com",
        "telephone": "+1-315-767-0368",
        "address": {
            "@type": "PostalAddress",
            "addressCountry": "US"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "email": "romer@aidistribution.com",
            "telephone": "+1-315-767-0368",
            "availableLanguage": "English",
            "hoursAvailable": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday"
                ],
                "opens": "09:00",
                "closes": "17:00",
                "timeZone": "America/New_York"
            }
        },
        "sameAs": [
            "https://facebook.com/",
            "https://instagram.com/",
            "https://youtube.com/",
            "https://twitter.com/",
            "https://linkedin.com/"
        ],
        "founder": "Gamer Bytes Team",
        "foundingDate": "2025",
        "slogan": "Fuel Your Game",
        "knowsAbout": [
            "Video Games",
            "Gaming News",
            "Game Reviews",
            "Gaming Entertainment",
            "AI Distribution",
            "Digital Media"
        ],
        "makesOffer": [
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "AI Distribution Platform",
                    "description": "Enhance product reach with AI driven listing and marketing solutions"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Gaming Media Content",
                    "description": "News, reviews, and entertainment related to video games"
                }
            }
        ]
    };

    // Website schema - appears on all pages
    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://gamerbytes.us/#website",
        "name": "Gamer Bytes",
        "description": "Premium Gaming Snacks & Energy Drinks",
        "url": "https://gamerbytes.us",
        "publisher": {
            "@id": "https://gamerbytes.us/#organization"
        },
        "potentialAction": {
            "@type": "SearchAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://gamerbytes.us/search?q={search_term_string}"
            },
            "query-input": "required name=search_term_string"
        },
        "inLanguage": "en-US"
    };

    // Breadcrumb schema - for navigation
    const breadcrumbSchema = breadcrumbs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.name,
            "item": item.url
        }))
    } : null;

    // About page schema
    const aboutSchema = currentPageType === 'about' ? {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": "About Gamer Bytes",
        "description": "Gamer Bytes is a digital gaming media company that focuses on news, reviews, and entertainment related to video games.",
        "mainEntity": {
            "@type": "Organization",
            "@id": "https://gamerbytes.us/#organization"
        }
    } : null;

    // Contact page schema
    const contactSchema = currentPageType === 'contact' ? {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contact Gamer Bytes",
        "description": "Get in touch with Gamer Bytes customer support for gaming news, reviews, and AI distribution platform inquiries",
        "mainEntity": {
            "@type": "Organization",
            "@id": "https://gamerbytes.us/#organization"
        }
    } : null;

    // Choose which schemas to include based on page type
    const schemasToInclude = [organizationSchema, websiteSchema];
    
    if (breadcrumbSchema) schemasToInclude.push(breadcrumbSchema);
    if (contactSchema) schemasToInclude.push(contactSchema);
    if (aboutSchema) schemasToInclude.push(aboutSchema);

    return (
        <>
            {schemasToInclude.map((schema, index) => (
                <script
                    key={index}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(schema)
                    }}
                />
            ))}
        </>
    );
};

export default GlobalSchema;