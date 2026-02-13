import ImageAssets from './utils/imageAssets';

export const categories = [
  { name: 'Men', icon: 'user' },
  { name: 'Women', icon: 'figma' },
  { name: 'Kids', icon: 'smile' },
  { name: 'Beauty', icon: 'droplet' },
  { name: 'Footwear', icon: 'shopping-cart' },
  { name: 'Home', icon: 'home' },
];

export const heroBanners = [
  { image: ImageAssets.background.bg1, title: 'NEW SEASON DROP' },
  { image: ImageAssets.background.bg2, title: 'UP TO 60% OFF' },
];

export const trendingPicks = [
  { _id: '1', brand: 'Brand A', name: 'Slim Formal Shirt', price: 999, discount: '50% OFF', images: [ImageAssets.Man.slimFormalShirtInWhite1], averageRating: 4.5, totalReviews: 120 },
  { _id: '2', brand: 'Brand B', name: 'Adilette Slide Sandal', price: 1499, discount: '40% OFF', images: [ImageAssets.Accessories.AdiletteSlideSandal], averageRating: 4.2, totalReviews: 85 },
];

export const topBrands = [
  { name: 'Brand 1', logo: ImageAssets.background.banner1 },
  { name: 'Brand 2', logo: ImageAssets.background.banner2 },
];

export const megaDeals = [
  { id: '1', title: 'Mega Deal 1', discount: 'FLAT 70% OFF', image: ImageAssets.background.bg3 },
  { id: '2', title: 'Mega Deal 2', discount: 'UNDER ₹999', image: ImageAssets.background.bg4 },
];

export const justDropped = [
  { id: '1', title: 'Look 1', image: ImageAssets.Man.hoodieInBlue1 },
  { id: '2', title: 'Look 2', image: ImageAssets.Man.jacketWithHoodInStone2 },
];
