export const brands = ["Dell", "HP", "Lenovo", "Apple", "ASUS"] as const;
export const categories = ["Business", "Student", "Gaming", "MacBook", "Workstation"] as const;
export const conditions = ["Grade A+ Imported", "Box-Pack New"] as const;

type Brand = typeof brands[number];
type Category = typeof categories[number];
type Condition = typeof conditions[number];

export type Laptop = {
  id: string;
  name: string;
  brand: Brand;
  categories: Category[];
  condition: Condition;
  price: number;
  image: string;
  processor: string;
  chip: string;
  ram: string;
  storage: string;
  display: string;
  graphics: string;
};

export const laptops: Laptop[] = [
  {
    id: "latitude-7420", name: "Dell Latitude 7420", brand: "Dell", categories: ["Business", "Student"],
    condition: "Grade A+ Imported", price: 89500, image: "/images/dell-xps.jpg",
    processor: "Intel Core i5-1145G7", chip: "i5-1145G7", ram: "16GB", storage: "256GB NVMe",
    display: "14″ FHD (1920 × 1080)", graphics: "Intel Iris Xe",
  },
  {
    id: "air-m1", name: "MacBook Air M1", brand: "Apple", categories: ["MacBook", "Student"],
    condition: "Grade A+ Imported", price: 149500, image: "/images/macbook.jpg",
    processor: "Apple M1, 8-core CPU", chip: "Apple M1", ram: "8GB", storage: "256GB SSD",
    display: "13.3″ Retina (2560 × 1600)", graphics: "Apple 7-core GPU",
  },
  {
    id: "t14-gen-2", name: "Lenovo ThinkPad T14 Gen 2", brand: "Lenovo", categories: ["Business", "Student"],
    condition: "Grade A+ Imported", price: 92500, image: "/images/thinkpad.jpg",
    processor: "AMD Ryzen 5 PRO 5650U", chip: "Ryzen 5 PRO", ram: "16GB", storage: "256GB NVMe",
    display: "14″ FHD IPS (1920 × 1080)", graphics: "AMD Radeon Graphics",
  },
  {
    id: "elitebook-840-g8", name: "HP EliteBook 840 G8", brand: "HP", categories: ["Business", "Student"],
    condition: "Grade A+ Imported", price: 98500, image: "/images/hp-elitebook.jpg",
    processor: "Intel Core i5-1135G7", chip: "i5-1135G7", ram: "16GB", storage: "512GB NVMe",
    display: "14″ FHD IPS (1920 × 1080)", graphics: "Intel Iris Xe",
  },
  {
    id: "xps-9315", name: "Dell XPS 13 9315", brand: "Dell", categories: ["Business"],
    condition: "Grade A+ Imported", price: 179500, image: "/images/dell-xps.jpg",
    processor: "Intel Core i7-1250U", chip: "i7-1250U", ram: "16GB", storage: "512GB NVMe",
    display: "13.4″ FHD+ (1920 × 1200)", graphics: "Intel Iris Xe",
  },
  {
    id: "precision-5560", name: "Dell Precision 5560", brand: "Dell", categories: ["Workstation"],
    condition: "Grade A+ Imported", price: 205000, image: "/images/dell-xps.jpg",
    processor: "Intel Core i7-11850H", chip: "i7-11850H", ram: "32GB", storage: "512GB NVMe",
    display: "15.6″ FHD+ (1920 × 1200)", graphics: "NVIDIA RTX A2000 4GB",
  },
  {
    id: "probook-450-g9", name: "HP ProBook 450 G9", brand: "HP", categories: ["Business", "Student"],
    condition: "Grade A+ Imported", price: 122500, image: "/images/hp-elitebook.jpg",
    processor: "Intel Core i5-1235U", chip: "i5-1235U", ram: "16GB", storage: "512GB NVMe",
    display: "15.6″ FHD IPS (1920 × 1080)", graphics: "Intel Iris Xe",
  },
  {
    id: "victus-15", name: "HP Victus 15 RTX 4050", brand: "HP", categories: ["Gaming"],
    condition: "Box-Pack New", price: 259500, image: "/images/gaming-rog.jpg",
    processor: "Intel Core i5-13420H", chip: "i5-13420H", ram: "16GB", storage: "512GB NVMe",
    display: "15.6″ FHD IPS, 144Hz", graphics: "NVIDIA GeForce RTX 4050 6GB",
  },
  {
    id: "x1-carbon-gen-9", name: "ThinkPad X1 Carbon Gen 9", brand: "Lenovo", categories: ["Business"],
    condition: "Grade A+ Imported", price: 138500, image: "/images/thinkpad.jpg",
    processor: "Intel Core i7-1165G7", chip: "i7-1165G7", ram: "16GB", storage: "512GB NVMe",
    display: "14″ WUXGA IPS (1920 × 1200)", graphics: "Intel Iris Xe",
  },
  {
    id: "legion-5-pro", name: "Lenovo Legion 5 Pro", brand: "Lenovo", categories: ["Gaming", "Workstation"],
    condition: "Grade A+ Imported", price: 275000, image: "/images/gaming-rog.jpg",
    processor: "AMD Ryzen 7 5800H", chip: "Ryzen 7 5800H", ram: "16GB", storage: "1TB NVMe",
    display: "16″ WQXGA IPS, 165Hz", graphics: "NVIDIA GeForce RTX 3070 8GB",
  },
  {
    id: "air-m2", name: "MacBook Air M2", brand: "Apple", categories: ["MacBook", "Student"],
    condition: "Grade A+ Imported", price: 239500, image: "/images/macbook.jpg",
    processor: "Apple M2, 8-core CPU", chip: "Apple M2", ram: "16GB", storage: "512GB SSD",
    display: "13.6″ Liquid Retina (2560 × 1664)", graphics: "Apple 10-core GPU",
  },
  {
    id: "pro-m3", name: "MacBook Pro 14 M3 Pro", brand: "Apple", categories: ["MacBook", "Workstation"],
    condition: "Box-Pack New", price: 489500, image: "/images/macbook.jpg",
    processor: "Apple M3 Pro, 11-core CPU", chip: "Apple M3 Pro", ram: "18GB", storage: "512GB SSD",
    display: "14.2″ Liquid Retina XDR, 120Hz", graphics: "Apple 14-core GPU",
  },
  {
    id: "zephyrus-g14", name: "ASUS ROG Zephyrus G14", brand: "ASUS", categories: ["Gaming", "Workstation"],
    condition: "Box-Pack New", price: 389500, image: "/images/gaming-rog.jpg",
    processor: "AMD Ryzen 9 8945HS", chip: "Ryzen 9 8945HS", ram: "16GB", storage: "1TB NVMe",
    display: "14″ 3K OLED, 120Hz", graphics: "NVIDIA GeForce RTX 4060 8GB",
  },
  {
    id: "zenbook-oled", name: "ASUS ZenBook 14 OLED", brand: "ASUS", categories: ["Business", "Student"],
    condition: "Box-Pack New", price: 289500, image: "/images/hp-elitebook.jpg",
    processor: "Intel Core Ultra 5 125H", chip: "Ultra 5 125H", ram: "16GB", storage: "512GB NVMe",
    display: "14″ WUXGA OLED (1920 × 1200)", graphics: "Intel Arc Graphics",
  },
];

export const featured = laptops[1];
export const phone = "0300 1753807";
export const phoneLink = "tel:+923001753807";

const numberFormat = new Intl.NumberFormat("en-PK");
export const pkr = (amount: number) => `Rs ${numberFormat.format(amount)}`;
export const whatsapp = (message: string) => `https://wa.me/923001753807?text=${encodeURIComponent(message)}`;
export const shopChat = whatsapp("Hi LaptopWave, I'd like help choosing a laptop.");
export const productChat = (laptop: Laptop, video = false) => whatsapp(
  `Hi LaptopWave, ${video ? "please send me a video of the exact unit for" : "I'd like to order"} the ${laptop.name} (${laptop.ram} / ${laptop.storage}) listed at ${pkr(laptop.price)} PKR. Please confirm availability.`,
);
