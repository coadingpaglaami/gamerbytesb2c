import { 
  Zap, 
  Candy, 
  Cookie, 
  Soup, 
  Coffee, 
  Gamepad2, 
  Package, 
  Apple, 
  Sparkles, 
  Wind, 
  ChefHat, 
  ShoppingBag, 
  Gift, 
  Globe, 
  Headphones 
} from 'lucide-react';

export default function GamingCategories() {
  const categories = [
    { id: 1, name: "Energy Snacks", icon: Zap },
    { id: 2, name: "Sugary Snacks", icon: Candy },
    { id: 3, name: "Salty & Crunchy Bites", icon: Cookie },
    { id: 4, name: "Instant Noodles & Soups", icon: Soup },
    { id: 5, name: "Energy Drinks", icon: Zap },
    { id: 6, name: "Coffee & Hot Beverages", icon: Coffee },
    { id: 7, name: "Gaming Gear Snacks Bundle", icon: Gamepad2 },
    { id: 8, name: "Healthy Gamer Bites", icon: Apple },
    { id: 9, name: "Novelty & Themed Candies", icon: Sparkles },
    { id: 10, name: "Mouth Fresheners", icon: Wind },
    { id: 11, name: "Mini Meals", icon: ChefHat },
    { id: 12, name: "Merch & Collectibles", icon: ShoppingBag },
    { id: 13, name: "Subscription Snack Boxes", icon: Gift },
    { id: 14, name: "International Snacks", icon: Globe },
    { id: 15, name: "Gaming Gear Add-ons", icon: Headphones }
  ];

  return (
    <section className="pt-8 bg-white">
      <div className="px-4 sm:px-6">
        <div className="relative">
          <div className="flex space-x-4 overflow-x-auto pb-4 hide-scrollbar max-w-[1440px] mx-auto">
            {categories.map((category, idx) => {
              const IconComponent = category.icon;
              return (
                <div 
                  key={category.id}
                  className={`flex-shrink-0 bg-white rounded-lg pr-4 pb-4 pt-4 w-32 cursor-pointer`}
                >
                  <div className="flex flex-col items-start text-start space-y-5">
                    <IconComponent size={24} className="text-black" />
                    <sm className="text-black font-medium">
                      {category.name}
                    </sm>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style> */}
    </section>
  );
}