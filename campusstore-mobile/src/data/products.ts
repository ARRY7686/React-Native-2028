export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'p1',
    categoryId: '1',
    name: 'A5 Spiral Notebook',
    price: 60,
    quantity: '200 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400',
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Colour Pencils',
    price: 120,
    quantity: '12 pencils',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400',
  },
  {
    id: 'p3',
    categoryId: '1',
    name: 'Pens and Markers Kit',
    price: 150,
    quantity: '20 pieces',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400',
  },
  {
    id: 'p4',
    categoryId: '2',
    name: 'Classic Salted Chips',
    price: 20,
    quantity: '52 g',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400',
  },
  {
    id: 'p5',
    categoryId: '2',
    name: 'Chocolate Bar Combo',
    price: 199,
    quantity: '6 bars',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400',
  },
  {
    id: 'p6',
    categoryId: '3',
    name: 'Laptop Backpack',
    price: 1299,
    quantity: '1 bag',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
  },
  {
    id: 'p7',
    categoryId: '3',
    name: 'Over-Ear Headphones',
    price: 999,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: 'p8',
    categoryId: '3',
    name: 'Desk Calculator',
    price: 450,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?w=400',
  },
  {
    id: 'p9',
    categoryId: '4',
    name: 'Steel Water Bottle',
    price: 399,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
  },
  {
    id: 'p10',
    categoryId: '4',
    name: 'Wood-Finish Flask',
    price: 549,
    quantity: '500 ml',
    image: 'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=400',
  },
  {
    id: 'p11',
    categoryId: '4',
    name: 'Gym Shaker Bottle',
    price: 299,
    quantity: '600 ml',
    image: 'https://images.unsplash.com/photo-1610824352934-c10d87b700cc?w=400',
  },
  {
    id: 'p12',
    categoryId: '5',
    name: 'Study Desk Lamp',
    price: 799,
    quantity: '1 lamp',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
  {
    id: 'p13',
    categoryId: '5',
    name: 'Soft Pillow',
    price: 349,
    quantity: '1 pillow',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400',
  },
  {
    id: 'p14',
    categoryId: '5',
    name: 'Ceramic Coffee Mug',
    price: 199,
    quantity: '350 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
  },
];
