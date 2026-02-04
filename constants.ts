import { Coffee, Sandwich, Utensils, Music, Book, Gamepad2, Info } from 'lucide-react';

export const CAFE_INFO = {
  name: "Haven Cafe",
  phone: "(907) 983-3553",
  address: "9th Broadway St, Skagway, AK 99840",
  website: "http://havencafeak.localsearch.com",
  established: 2001,
  description: "Established in 2001, Haven Cafe is a family-style restaurant serving the residents of southeastern Alaska. We offer a cozy atmosphere with a bookshelf, games, and regular community events.",
  hours: {
    weekdays: "7:00 AM - 7:00 PM",
    weekends: "8:00 AM - 8:00 PM"
  }
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'events', label: 'Events' },
  { id: 'reviews', label: 'Reviews' },
];

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'Beverages' | 'Appetizers' | 'Soups & Salads' | 'Sandwiches' | 'Entrees' | 'Desserts';
}

export const MENU_ITEMS: MenuItem[] = [
  // Beverages
  {
    name: "Classic Cafe Latte",
    description: "Rich espresso with steamed milk and a light layer of foam.",
    price: "$4.50",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800",
    category: "Beverages"
  },
  {
    name: "Espresso Milk Shake",
    description: "A decadent blend of vanilla ice cream and fresh espresso.",
    price: "$6.00",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800",
    category: "Beverages"
  },
  {
    name: "Italian Soda",
    description: "Sparkling water with your choice of flavored syrup and cream.",
    price: "$3.75",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
    category: "Beverages"
  },
  {
    name: "Signature Hot Chocolate",
    description: "Velvety cocoa topped with whipped cream and chocolate shavings.",
    price: "$4.00",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800",
    category: "Beverages"
  },
  
  // Appetizers
  {
    name: "Hummus Plate",
    description: "Homemade garlic hummus served with warm pita and crisp veggies.",
    price: "$9.00",
    image: "https://images.unsplash.com/photo-1637949385162-e416fb15b2ce?auto=format&fit=crop&q=80&w=800",
    category: "Appetizers"
  },
  {
    name: "Bruschetta",
    description: "Toasted baguette topped with fresh tomatoes, basil, and balsamic glaze.",
    price: "$8.50",
    image: "https://images.unsplash.com/photo-1572695157369-a0eac271ad61?auto=format&fit=crop&q=80&w=800",
    category: "Appetizers"
  },

  // Soups & Salads
  {
    name: "Soup of the Day",
    description: "Made fresh daily with seasonal ingredients. Ask your server!",
    price: "$6.50",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800",
    category: "Soups & Salads"
  },
  {
    name: "Alaskan Caesar Salad",
    description: "Crisp romaine, parmesan, croutons, and our signature smoked salmon dressing.",
    price: "$12.00",
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&q=80&w=800",
    category: "Soups & Salads"
  },
  {
    name: "Warm Goat Cheese Salad",
    description: "Mixed greens, walnuts, cranberries, and warm goat cheese medallions.",
    price: "$13.50",
    image: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&q=80&w=800",
    category: "Soups & Salads"
  },

  // Sandwiches
  {
    name: "Turkey & Swiss Wrap",
    description: "Roasted turkey, swiss cheese, fresh greens in a soft tortilla.",
    price: "$11.50",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800",
    category: "Sandwiches"
  },
  {
    name: "Garden Veggie Hoagie",
    description: "Loaded with fresh seasonal vegetables, avocado, and hummus.",
    price: "$10.50",
    image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&q=80&w=800",
    category: "Sandwiches"
  },
  {
    name: "Roast Beef Artisan",
    description: "Premium roast beef with horseradish mayo on rustic sourdough.",
    price: "$12.00",
    image: "https://images.unsplash.com/photo-1553909489-cd47e3b4430f?auto=format&fit=crop&q=80&w=800",
    category: "Sandwiches"
  },

  // Entrees
  {
    name: "Shepherd's Pie",
    description: "Traditional lamb and beef savory pie topped with golden mashed potatoes.",
    price: "$16.00",
    image: "https://images.unsplash.com/photo-1662916620755-90ae95b12873?auto=format&fit=crop&q=80&w=800",
    category: "Entrees"
  },
  {
    name: "Spinach & Feta Quiche",
    description: "Served warm with a side of mixed greens.",
    price: "$14.00",
    image: "https://images.unsplash.com/photo-1647424682029-760777085c88?auto=format&fit=crop&q=80&w=800",
    category: "Entrees"
  },

  // Desserts
  {
    name: "Daily Pastries",
    description: "Freshly baked muffins, scones, and cookies.",
    price: "$3.50",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800",
    category: "Desserts"
  },
  {
    name: "Berry Cheesecake",
    description: "Rich, creamy cheesecake with a mixed berry coulis.",
    price: "$5.50",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=800",
    category: "Desserts"
  }
];

export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1463797221720-6b07e6426c24?auto=format&fit=crop&q=80&w=800",
];

export const EVENTS = [
  {
    title: "Poetry Night",
    day: "Thursdays",
    time: "7:00 PM",
    icon: Book,
    description: "Share your verses or listen to local poets."
  },
  {
    title: "Live Music",
    day: "Fridays",
    time: "8:00 PM",
    icon: Music,
    description: "Acoustic sets from Skagway's finest musicians."
  },
  {
    title: "Game Night",
    day: "Wednesdays",
    time: "6:00 PM",
    icon: Gamepad2,
    description: "Board games and card tournaments for all ages."
  }
];

export const REVIEWS = [
  {
    author: "Sarah J.",
    rating: 5,
    text: "First-class experience! The espresso milk shake is to die for. A perfect spot to escape the cold."
  },
  {
    author: "Mike T.",
    rating: 4,
    text: "Better than most places in town. The hoagies are huge and the atmosphere is very relaxing."
  },
  {
    author: "Emily R.",
    rating: 5,
    text: "I love the community vibe here. The bookshelf is a nice touch. Great soup too!"
  }
];
