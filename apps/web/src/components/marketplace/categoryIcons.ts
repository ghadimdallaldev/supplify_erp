import {
  Amphora,
  Archive,
  Bean,
  Beef,
  Bone,
  Box,
  Bug,
  Cake,
  Carrot,
  Cheese,
  ChefHat,
  Cherry,
  Citrus,
  Coffee,
  Cookie,
  CookingPot,
  Croissant,
  Droplet,
  Droplets,
  Egg,
  Ellipsis,
  Fish,
  FishSymbol,
  FlaskConical,
  Flame,
  ForkKnife,
  Hamburger,
  Hand,
  IceCreamCone,
  Leaf,
  LeafyGreen,
  Martini,
  Microwave,
  Nut,
  Package,
  Popcorn,
  Salad,
  Scroll,
  Shirt,
  ShoppingBag,
  ShoppingBasket,
  Shrimp,
  Snowflake,
  SoapDispenserDroplet,
  Soup,
  SprayCan,
  Sprout,
  Toilet,
  TowelRack,
  UtensilsCrossed,
  Wheat,
  Wine,
  type LucideIcon,
} from 'lucide-react'

/**
 * `product_category.icon_key` → icon component. The keys are the kebab-case Phosphor
 * vocabulary shared with mobile (spec §11.6); the web renders the closest lucide glyph.
 * Keep in sync with the seeded tree; unknown keys use the fallback.
 */
export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  archive: Archive,
  bag: ShoppingBag,
  basket: ShoppingBasket,
  bone: Bone,
  'bowl-food': Salad,
  'bowl-steam': Soup,
  bread: Croissant,
  bug: Bug,
  cake: Cake,
  carrot: Carrot,
  cheese: Cheese,
  'chef-hat': ChefHat,
  cherries: Cherry,
  coffee: Coffee,
  'coffee-bean': Bean,
  cookie: Cookie,
  'cooking-pot': CookingPot,
  cow: Beef,
  cube: Box,
  'dots-three': Ellipsis,
  drop: Droplet,
  'drop-half': Droplets,
  egg: Egg,
  fire: Flame,
  fish: Fish,
  'fish-simple': FishSymbol,
  flask: FlaskConical,
  'fork-knife': ForkKnife,
  grains: Wheat,
  hamburger: Hamburger,
  hand: Hand,
  'hand-soap': SoapDispenserDroplet,
  'ice-cream': IceCreamCone,
  jar: Amphora,
  knife: UtensilsCrossed,
  leaf: Leaf,
  martini: Martini,
  nut: Nut,
  'orange-slice': Citrus,
  oven: Microwave,
  package: Package,
  pepper: LeafyGreen,
  plant: Sprout,
  popcorn: Popcorn,
  scroll: Scroll,
  shrimp: Shrimp,
  snowflake: Snowflake,
  'spray-bottle': SprayCan,
  't-shirt': Shirt,
  'toilet-paper': Toilet,
  towel: TowelRack,
  wine: Wine,
}

export const FALLBACK_CATEGORY_ICON: LucideIcon = ShoppingBasket

export function categoryIcon(iconKey: string | null | undefined): LucideIcon {
  return (iconKey && CATEGORY_ICONS[iconKey]) || FALLBACK_CATEGORY_ICON
}

/**
 * Soft tint per department icon, so the tile grid reads as distinct aisles. Tokens only (dark
 * mode follows the theme); the hue cycles by a stable hash of the key.
 */
const TINTS = [
  'bg-brand-pale text-brand-mid',
  'bg-amber-pale text-amber',
  'bg-mint-pale text-mint',
  'bg-surface-mid text-ink-mid',
]

export function categoryTint(key: string | null | undefined): string {
  const text = key || ''
  let hash = 0
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) | 0
  return TINTS[Math.abs(hash) % TINTS.length]
}
