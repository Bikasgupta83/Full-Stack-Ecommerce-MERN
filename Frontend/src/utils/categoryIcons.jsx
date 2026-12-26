import {
  Smartphone,
  Laptop,
  Watch,
  Camera,
  Headphones,
  Gamepad2,
  Package,
  Shirt,
  Home,
  Heart,
  Dumbbell,
  Baby,
  ShoppingBag,
  Tv,
  Tablet,
  Speaker,
  Keyboard,
  Mouse,
  Cpu,
  Monitor,
  Tag,
} from "lucide-react";

const iconRegistry = {
  // Exact icon names
  Smartphone,
  Laptop,
  Watch,
  Camera,
  Headphones,
  Gamepad2,
  Package,
  Shirt,
  Home,
  Heart,
  Dumbbell,
  Baby,
  ShoppingBag,
  Tv,
  Tablet,
  Speaker,
  Keyboard,
  Mouse,
  Cpu,
  Monitor,
  Tag,
  // Common category names
  Phones: Smartphone,
  Computers: Laptop,
  SmartWatch: Watch,
  Gaming: Gamepad2,
  Electronics: Cpu,
  Audio: Headphones,
  "Woman's Fashion": Shirt,
  "Men's Fashion": Shirt,
  "Home & Lifestyle": Home,
  Medicine: Heart,
  "Sports & Outdoor": Dumbbell,
  "Baby's & Toys": Baby,
  "Groceries & Pets": ShoppingBag,
  "Health & Beauty": Tag,
};

export function getCategoryIcon(nameOrIcon) {
  if (!nameOrIcon) return Package;
  if (iconRegistry[nameOrIcon]) return iconRegistry[nameOrIcon];
  const lower = String(nameOrIcon).toLowerCase();
  const match = Object.keys(iconRegistry).find((key) => key.toLowerCase() === lower);
  return match ? iconRegistry[match] : Package;
}

export function CategoryIcon({ name, icon, className = "h-5 w-5", strokeWidth = 1.6 }) {
  const Icon = getCategoryIcon(icon || name);
  return <Icon className={className} strokeWidth={strokeWidth} />;
}
