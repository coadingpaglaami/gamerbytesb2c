'use client'

import React from 'react';
import { Star, Clock, ChevronRight } from 'lucide-react';
import Link from 'next/link';

// Dummy product data
const products = [
    {
        id: 1,
        name: 'Noise-Canceling Over-Ear Headphones',
        image: 'https://picsum.photos/300/200?text=Over-Ear+Headphones',
        rating: 4.6,
        totalRatings: 142,
        description: 'Premium sound with hybrid active noise cancellation and 40-hour battery life.',
        price: 149.99,
        discount: 25,
        originalPrice: 199.99
    },
    {
        id: 2,
        name: 'Smart Fitness Tracker Band 6',
        image: 'https://picsum.photos/300/200?text=Fitness+Tracker',
        rating: 4.3,
        totalRatings: 98,
        description: 'Track steps, heart rate, and sleep with a full-color AMOLED display.',
        price: 59.99,
        discount: 20,
        originalPrice: 74.99
    },
    {
        id: 3,
        name: 'Rugged Outdoor Bluetooth Speaker',
        image: 'https://picsum.photos/300/200?text=Outdoor+Speaker',
        rating: 4.1,
        totalRatings: 73,
        description: 'Waterproof, dustproof speaker with 24-hour battery life and deep bass.',
        price: 89.99,
        discount: 28,
        originalPrice: 124.99
    },
    {
        id: 4,
        name: 'Wireless Ergonomic Mouse Pro',
        image: 'https://picsum.photos/300/200?text=Ergonomic+Mouse',
        rating: 4.8,
        totalRatings: 215,
        description: 'Designed for productivity with adjustable DPI and silent clicks.',
        price: 39.99,
        discount: 10,
        originalPrice: 44.99
    },
    {
        id: 5,
        name: 'Ultra Slim 15W Wireless Charger Pad',
        image: 'https://picsum.photos/300/200?text=Wireless+Charger',
        rating: 4.4,
        totalRatings: 64,
        description: 'Fast-charging pad compatible with iPhone, Android, and earbuds.',
        price: 24.99,
        discount: 17,
        originalPrice: 29.99
    },
    {
        id: 6,
        name: '1080p Compact Home Security Camera',
        image: 'https://picsum.photos/300/200?text=Security+Camera',
        rating: 4.2,
        totalRatings: 133,
        description: 'Motion detection, night vision, and app alerts with cloud storage support.',
        price: 69.99,
        discount: 22,
        originalPrice: 89.99
    },
    {
        id: 7,
        name: 'Mechanical Gaming Keyboard RGB X10',
        image: 'https://picsum.photos/300/200?text=Gaming+Keyboard',
        rating: 4.7,
        totalRatings: 290,
        description: 'Tactile keys, RGB backlight, and anti-ghosting for fast-paced gaming.',
        price: 119.99,
        discount: 30,
        originalPrice: 169.99
    },
    {
        id: 8,
        name: '4K Ultra HD Streaming Stick',
        image: 'https://picsum.photos/300/200?text=Streaming+Stick',
        rating: 4.5,
        totalRatings: 176,
        description: 'Stream your favorite shows with voice control and smart home integration.',
        price: 49.99,
        discount: 16,
        originalPrice: 59.99
    }
];


// Countdown component
const Countdown = () => {
    const [timeLeft, setTimeLeft] = React.useState({
        hours: 12,
        minutes: 34,
        seconds: 56
    });

    React.useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                const seconds = prev.seconds - 1;
                const minutes = seconds < 0 ? prev.minutes - 1 : prev.minutes;
                const hours = minutes < 0 ? prev.hours - 1 : prev.hours;

                return {
                    hours: hours < 0 ? 23 : hours,
                    minutes: minutes < 0 ? 59 : minutes,
                    seconds: seconds < 0 ? 59 : seconds
                };
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="flex items-center gap-1 text-sm bg-whitesmoke px-3 py-1 rounded-md">
            <Clock size={16} className="text-gray-600" />
            <span className="font-medium text-gray-800">
                {String(timeLeft.hours).padStart(2, '0')}:
                {String(timeLeft.minutes).padStart(2, '0')}:
                {String(timeLeft.seconds).padStart(2, '0')}
            </span>
        </div>
    );
};

// Product card component (export this to reuse in other pages)
export const ProductCard = ({ product }) => {
    return (
        <div className="bg-white rounded-lg overflow-hidden h-full transition-shadow">
            <Link href={`/products/${product.id}`} className="h-full grid">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>

                <div className="flex items-center mb-2">
                    <div className="flex items-center mr-2">
                        <Star size={16} className="fill-yellow-400 text-yellow-400" />
                        <span className="ml-1 text-sm font-medium">
                            {product.rating.toFixed(1)}
                        </span>
                    </div>
                    <span className="text-xs text-ash">({product.totalRatings})</span>
                </div>

                <p className="text-sm text-ash mb-3">{product.description}</p>

                <div className="flex items-end justify-between mb-4">
                    <div>
                        <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
                        <span className="ml-2 text-sm text-ash line-through">-{product.discount}%</span>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button className="btn flex-1 py-2 text-sm font-medium">
                        Buy Now
                    </button>
                    <button className="btn-secondary text-sm font-medium">
                        Add to Cart
                    </button>
                </div>
            </Link>
        </div>
    );
};

export default function LimitedDeals() {
    return (
        <div className="max-w-[1440px] mx-auto py-8 px-4">
            {/* Header with countdown and view all button */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                <div className="flex items-center gap-4">
                    <h2 className="text-2xl font-bold text-gray-900">Limited Time Deals</h2>
                    <Countdown />
                </div>

                <Link href={'limited-deals'} className="flex items-center text-sm text-ash font-medium text-primary hover:text-primary-dark">
                    View All <ChevronRight size={16} className="ml-1" />
                </Link>
            </div>

            {/* Products grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Load more button */}
            <div className="text-center">
                <button className="btn-secondary">
                    Load More
                </button>
            </div>
        </div>
    );
}