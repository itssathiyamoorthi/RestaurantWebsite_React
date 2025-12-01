export interface Recipe {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'Veg' | 'Non-Veg' | 'Desserts' | 'Beverages';
  image: string;
}

export const recipes: Recipe[] = [
  {
    id: 1,
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, tomatoes, and basil',
    price: 499,
    category: 'Veg',
    image: 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 2,
    name: 'Grilled Chicken Breast',
    description: 'Tender grilled chicken with herbs and lemon butter sauce',
    price: 1899,
    category: 'Non-Veg',
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 3,
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce with parmesan and croutons',
    price: 999,
    category: 'Veg',
    image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 4,
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center and vanilla ice cream',
    price: 799,
    category: 'Desserts',
    image: 'https://images.pexels.com/photos/1120970/pexels-photo-1120970.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 5,
    name: 'Beef Burger',
    description: 'Juicy beef patty with cheese, lettuce, and special sauce',
    price: 1499,
    category: 'Non-Veg',
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 6,
    name: 'Fresh Smoothie Bowl',
    description: 'Acai bowl topped with granola, berries, and honey',
    price: 1199,
    category: 'Beverages',
    image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 7,
    name: 'Pasta Carbonara',
    description: 'Creamy pasta with bacon, egg, and parmesan cheese',
    price: 1599,
    category: 'Non-Veg',
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 8,
    name: 'Vegetable Spring Rolls',
    description: 'Crispy rolls filled with fresh vegetables and herbs',
    price: 899,
    category: 'Veg',
    image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 9,
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee-soaked ladyfingers',
    price: 799,
    category: 'Desserts',
    image: 'https://images.pexels.com/photos/6880219/pexels-photo-6880219.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 10,
    name: 'Iced Matcha Latte',
    description: 'Refreshing green tea latte with milk and ice',
    price: 599,
    category: 'Beverages',
    image: 'https://images.pexels.com/photos/5946998/pexels-photo-5946998.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 11,
    name: 'Salmon Teriyaki',
    description: 'Grilled salmon glazed with sweet teriyaki sauce',
    price: 2299,
    category: 'Non-Veg',
    image: 'https://images.pexels.com/photos/3763816/pexels-photo-3763816.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 12,
    name: 'Mushroom Risotto',
    description: 'Creamy Italian rice with mixed mushrooms and truffle oil',
    price: 1699,
    category: 'Veg',
    image: 'https://images.pexels.com/photos/8878645/pexels-photo-8878645.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];
