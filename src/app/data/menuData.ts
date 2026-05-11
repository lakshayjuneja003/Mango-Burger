export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Burgers' | 'Sandwiches' | 'Fries' | 'Combos' | 'Drinks';
  badge?: 'Bestseller' | 'New' | 'Veg';
  ingredients?: string[];
  addons?: { name: string; price: number }[];
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  image: string;
  validUntil: string;
  price?: number;
}

export const menuItems: MenuItem[] = [
  // Burgers
  {
    id: 'classic-burger',
    name: 'Classic Burger',
    description: 'Juicy beef patty with lettuce, tomato, and our special sauce',
    price: 129,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop',
    category: 'Burgers',
    badge: 'Bestseller',
    ingredients: ['Beef Patty', 'Lettuce', 'Tomato', 'Cheese', 'Special Sauce'],
    addons: [
      { name: 'Extra Cheese', price: 20 },
      { name: 'Bacon', price: 30 },
      { name: 'Egg', price: 25 }
    ]
  },
  {
    id: 'chicken-burger',
    name: 'Chicken Delight',
    description: 'Crispy chicken fillet with mayo and fresh veggies',
    price: 119,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&h=400&fit=crop',
    category: 'Burgers',
    ingredients: ['Chicken Fillet', 'Lettuce', 'Tomato', 'Mayo'],
    addons: [
      { name: 'Extra Cheese', price: 20 },
      { name: 'Spicy Sauce', price: 10 }
    ]
  },
  {
    id: 'veggie-burger',
    name: 'Veggie Supreme',
    description: 'Fresh vegetables with paneer patty and mint chutney',
    price: 99,
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500&h=400&fit=crop',
    category: 'Burgers',
    badge: 'Veg',
    ingredients: ['Paneer Patty', 'Lettuce', 'Onion', 'Tomato', 'Mint Chutney'],
    addons: [
      { name: 'Extra Cheese', price: 20 },
      { name: 'Grilled Mushroom', price: 25 }
    ]
  },
  {
    id: 'cheese-burger',
    name: 'Double Cheese Blast',
    description: 'Double beef patty loaded with melted cheese',
    price: 159,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&h=400&fit=crop',
    category: 'Burgers',
    badge: 'New',
    ingredients: ['Double Beef Patty', 'Double Cheese', 'Lettuce', 'Pickles'],
    addons: [
      { name: 'Extra Patty', price: 40 },
      { name: 'Bacon', price: 30 }
    ]
  },
  {
    id: 'spicy-burger',
    name: 'Spicy Inferno',
    description: 'Hot and spicy chicken with jalapeños',
    price: 139,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&h=400&fit=crop',
    category: 'Burgers',
    ingredients: ['Spicy Chicken', 'Jalapeños', 'Hot Sauce', 'Lettuce'],
    addons: [
      { name: 'Extra Jalapeños', price: 15 },
      { name: 'Extra Cheese', price: 20 }
    ]
  },

  // Sandwiches
  {
    id: 'club-sandwich',
    name: 'Club Sandwich',
    description: 'Triple-layered with chicken, egg, and veggies',
    price: 109,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&h=400&fit=crop',
    category: 'Sandwiches',
    badge: 'Bestseller',
    ingredients: ['Chicken', 'Egg', 'Lettuce', 'Tomato', 'Mayo'],
    addons: [
      { name: 'Extra Chicken', price: 30 }
    ]
  },
  {
    id: 'grilled-sandwich',
    name: 'Grilled Veg Sandwich',
    description: 'Grilled veggies with cheese and herbs',
    price: 89,
    image: 'https://images.unsplash.com/photo-1621852004158-f3bc188ace2d?w=500&h=400&fit=crop',
    category: 'Sandwiches',
    badge: 'Veg',
    ingredients: ['Mixed Vegetables', 'Cheese', 'Herbs'],
    addons: [
      { name: 'Extra Cheese', price: 20 }
    ]
  },
  {
    id: 'paneer-sandwich',
    name: 'Paneer Tikka Sandwich',
    description: 'Grilled paneer tikka with mint mayo',
    price: 99,
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&h=400&fit=crop',
    category: 'Sandwiches',
    badge: 'Veg',
    ingredients: ['Paneer Tikka', 'Mint Mayo', 'Onions', 'Capsicum'],
    addons: [
      { name: 'Extra Paneer', price: 25 }
    ]
  },

  // Fries
  {
    id: 'classic-fries',
    name: 'Classic Fries',
    description: 'Crispy golden fries with salt',
    price: 59,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&h=400&fit=crop',
    category: 'Fries',
    badge: 'Veg',
    ingredients: ['Potatoes', 'Salt'],
    addons: []
  },
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Fries',
    description: 'Fries tossed in spicy peri peri seasoning',
    price: 79,
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&h=400&fit=crop',
    category: 'Fries',
    badge: 'Bestseller',
    ingredients: ['Potatoes', 'Peri Peri Seasoning'],
    addons: [
      { name: 'Cheese Dip', price: 20 }
    ]
  },
  {
    id: 'cheese-fries',
    name: 'Loaded Cheese Fries',
    description: 'Fries loaded with melted cheese and herbs',
    price: 99,
    image: 'https://images.unsplash.com/photo-1630431341973-02e1be07fbb3?w=500&h=400&fit=crop',
    category: 'Fries',
    badge: 'New',
    ingredients: ['Potatoes', 'Cheese Sauce', 'Herbs'],
    addons: [
      { name: 'Bacon Bits', price: 30 }
    ]
  },

  // Combos
  {
    id: 'student-special',
    name: 'Student Special',
    description: 'Burger + Fries + Drink',
    price: 149,
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500&h=400&fit=crop',
    category: 'Combos',
    badge: 'Bestseller',
    ingredients: ['Burger', 'Fries', 'Soft Drink'],
    addons: []
  },
  {
    id: 'family-combo',
    name: 'Family Feast',
    description: '4 Burgers + 2 Large Fries + 4 Drinks',
    price: 499,
    image: 'https://images.unsplash.com/photo-1598514982901-ae62764ae75e?w=500&h=400&fit=crop',
    category: 'Combos',
    ingredients: ['4 Burgers', '2 Large Fries', '4 Drinks'],
    addons: []
  },
  {
    id: 'couple-combo',
    name: 'Couple Combo',
    description: '2 Burgers + Fries + 2 Drinks',
    price: 249,
    image: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=500&h=400&fit=crop',
    category: 'Combos',
    badge: 'New',
    ingredients: ['2 Burgers', 'Fries', '2 Drinks'],
    addons: []
  },

  // Drinks
  {
    id: 'coke',
    name: 'Coca Cola',
    description: 'Chilled Coca Cola',
    price: 39,
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&h=400&fit=crop',
    category: 'Drinks',
    ingredients: [],
    addons: []
  },
  {
    id: 'mango-shake',
    name: 'Mango Shake',
    description: 'Fresh mango milkshake',
    price: 69,
    image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500&h=400&fit=crop',
    category: 'Drinks',
    badge: 'Bestseller',
    ingredients: ['Mango', 'Milk', 'Sugar'],
    addons: [
      { name: 'Ice Cream Scoop', price: 20 }
    ]
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    description: 'Iced coffee with milk',
    price: 59,
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500&h=400&fit=crop',
    category: 'Drinks',
    ingredients: ['Coffee', 'Milk', 'Ice'],
    addons: [
      { name: 'Chocolate Syrup', price: 15 }
    ]
  }
];

export const offers: Offer[] = [
  {
    id: 'student-deal',
    title: 'Student Special - Under ₹99',
    description: 'Get our delicious veggie burger for just ₹99. Valid for students with ID.',
    discount: '20% OFF',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=800&h=600&fit=crop',
    validUntil: 'May 31, 2026',
    price: 99
  },
  {
    id: 'bogo',
    title: 'Buy 1 Get 1 Free',
    description: 'Buy any burger and get another one absolutely free. Available all day!',
    discount: 'BOGO',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop',
    validUntil: 'April 30, 2026'
  },
  {
    id: 'family-deal',
    title: 'Family Combo Deal',
    description: 'Save ₹100 on our Family Feast combo. Perfect for 4 people!',
    discount: '₹100 OFF',
    image: 'https://images.unsplash.com/photo-1598514982901-ae62764ae75e?w=800&h=600&fit=crop',
    validUntil: 'June 15, 2026',
    price: 499
  },
  {
    id: 'lunch-special',
    title: 'Lunch Hour Special',
    description: 'Get 15% off on all orders between 12 PM - 3 PM.',
    discount: '15% OFF',
    image: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=800&h=600&fit=crop',
    validUntil: 'Ongoing'
  }
];

export const reviews = [
  {
    id: '1',
    name: 'Rahul Sharma',
    rating: 5,
    comment: 'Best burgers in Yamunanagar! The Classic Burger is my favorite. Fresh ingredients and great taste!',
    date: 'April 20, 2026'
  },
  {
    id: '2',
    name: 'Priya Gupta',
    rating: 5,
    comment: 'Amazing student deals! I come here every week. The staff is friendly and service is quick.',
    date: 'April 18, 2026'
  },
  {
    id: '3',
    name: 'Amit Kumar',
    rating: 4,
    comment: 'Great food and value for money. The peri peri fries are addictive! Highly recommended.',
    date: 'April 15, 2026'
  },
  {
    id: '4',
    name: 'Sneha Patel',
    rating: 5,
    comment: 'Love the veggie options! The paneer burger is delicious. Clean place and quick service.',
    date: 'April 12, 2026'
  }
];
