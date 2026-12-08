import type { CartItem } from '../types';

export const TAX_RATE = 0.08;
export const FREE_SHIPPING_THRESHOLD = 100;
export const STANDARD_SHIPPING_FEE = 10;

function roundCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function calculateSubtotal(items: CartItem[]): number {
  const sum = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  return roundCents(sum);
}

export function calculateTax(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return roundCents(subtotal * TAX_RATE);
}

export function calculateShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal > FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}

export function calculateTotal(
  subtotal: number,
  tax: number,
  shipping: number
): number {
  return roundCents(subtotal + tax + shipping);
}

export function formatCategoryLabel(category: string): string {
  switch (category.toLowerCase()) {
    case 'all':
      return 'All Products';
    case 'electronics':
      return 'Electronics';
    case 'jewelery':
      return 'Jewelry';
    case "men's clothing":
      return "Men's Clothing";
    case "women's clothing":
      return "Women's Clothing";
    default:
      return category
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
  }
}

export function getCategoryShowcaseImage(category: string): string {
  switch (category.toLowerCase()) {
    case 'electronics':
      return '/src/assets/images/category_electronics_studio_1796738294327.jpg';
    case 'jewelery':
      return '/src/assets/images/category_jewelry_studio_1796738295686.jpg';
    case "men's clothing":
      return '/src/assets/images/category_mens_apparel_1796738294772.jpg';
    case "women's clothing":
      return '/src/assets/images/category_womens_apparel_1796738295150.jpg';
    default:
      return '/src/assets/images/hero_curated_collection_1796738295193.jpg';
  }
}

export function generateOrderId(): string {
  const year = new Date().getFullYear();
  const randomCode = Math.floor(100000 + Math.random() * 900000);
  return `SS-${year}-${randomCode}`;
}
