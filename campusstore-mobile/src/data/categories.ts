import type { Category } from '@/types/category';

// TEMPORARY (A9): only the category screen still reads this array.
// IDs '1'-'5' match the IDs a fresh seed.sql run generates. Removed in A10.

export const categories: Category[] = [
  {
    id: '1',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=300',
  },
  {
    id: '2',
    name: 'Snacks',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300',
  },
  {
    id: '3',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300',
  },
  {
    id: '4',
    name: 'Bottles',
    image: 'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=300',
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?w=300',
  },
];
