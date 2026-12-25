export const categories = ["Gaming", "Business", "Student", "Creator", "MacBook", "Workstation"] as const;
export const conditions = ["Grade A+ Imported", "Box-Pack New"] as const;
export const orderStatuses = ["Pending", "Video Sent", "Confirmed", "Dispatched", "Delivered", "Cancelled"] as const;

export const useCases = [
  { name: "Gaming", image: "/images/v2-gaming.jpg" },
  { name: "Business", image: "/images/v2-business.jpg" },
  { name: "Student", image: "/images/v2-student.jpg" },
  { name: "Creator", image: "/images/v2-creator.jpg" },
] as const;

export const studioImages = [
  ...useCases.map(({ image }) => image),
  "/images/macbook.jpg", "/images/dell-xps.jpg", "/images/thinkpad.jpg", "/images/hp-elitebook.jpg", "/images/gaming-rog.jpg",
];

export type Category = typeof categories[number];
export type Condition = typeof conditions[number];
export type OrderStatus = typeof orderStatuses[number];

export type ProductFields = {
  slug: string;
  name: string;
  brand: string;
  category: Category;
  condition: Condition;
  price_pkr: number;
  original_price_pkr: number | null;
  cpu: string;
  ram: string;
  storage: string;
  display: string;
  gpu: string;
  battery_health: string;
  warranty: string;
  charger_included: boolean;
  in_stock: boolean;
  featured: boolean;
  is_deal: boolean;
  image_url: string;
  short_specs: string;
  description: string | null;
};

export type Laptop = ProductFields & { id: string; created_at?: string; updated_at?: string };
export type OrderItem = { product_id: string; name: string; quantity: number; unit_price_pkr: number };
export type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_city: string;
  customer_address: string;
  items: OrderItem[];
  total_pkr: number;
  status: OrderStatus;
  channel: string;
  created_at?: string;
};

export const phone = "0300 1753807";
export const phoneLink = "tel:+923001753807";
const numberFormat = new Intl.NumberFormat("en-PK");
export const pkr = (amount: number) => `Rs ${numberFormat.format(amount)}`;
export const whatsapp = (message: string) => `https://wa.me/923001753807?text=${encodeURIComponent(message)}`;
export const shopChat = whatsapp("Hi LaptopWave, I'd like help choosing a laptop.");
export const productChat = (laptop: Laptop, video = false) => whatsapp(
  `Hi LaptopWave, ${video ? "please send me a video of the exact unit for" : "I'd like to order"} the ${laptop.name} (${laptop.ram} / ${laptop.storage}) listed at ${pkr(laptop.price_pkr)}. Please confirm availability.`,
);
