export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice: number;
  discount: number;
  stock: number;
  description: string;
  image: string;
  category: 'Gaming' | 'Ultrabook' | 'Business' | 'Budget';
  brand: 'Apple' | 'Dell' | 'Lenovo' | 'HP' | 'ASUS' | 'Acer';
  rating: number;
  reviewsCount: number;
  features: string[];
  specifications: Record<string, string>;
  reviews: Review[];
}

export const mockProducts: Product[] = [
  {
    id: 'rog-zephyrus',
    name: 'ASUS ROG Zephyrus G16 (2024)',
    tagline: 'Ultra-thin Premium OLED Gaming Laptop',
    price: 2299,
    originalPrice: 2499,
    discount: 200,
    stock: 3,
    description: 'Power meets precision in the ASUS ROG Zephyrus G16. Featuring an ultra-sleek, CNC-aluminum chassis, this machine packs a massive punch with top-tier silicon and a stunning 240Hz ROG Nebula OLED display, rendering games in breathtaking clarity.',
    image: '/images/rog-zephyrus.jpg',
    category: 'Gaming',
    brand: 'ASUS',
    rating: 4.8,
    reviewsCount: 142,
    features: [
      'NVIDIA GeForce RTX 4080 Laptop GPU with 115W TGP',
      'Intel Core Ultra 9 185H Processor with AI Acceleration',
      '16" 2.5K (2560x1600) ROG Nebula OLED 240Hz Display',
      'Sleek CNC-machined aluminum body measuring just 0.59 inches thick'
    ],
    specifications: {
      'Processor': 'Intel Core Ultra 9 185H (16 Cores, Up to 5.1GHz)',
      'RAM': '32GB LPDDR5X-7467 (Dual Channel)',
      'Storage': '1TB PCIe 4.0 NVMe M.2 SSD',
      'Graphics': 'NVIDIA GeForce RTX 4080 (12GB GDDR6)',
      'Display': '16" 2.5K OLED, 240Hz, 0.2ms response, DCI-P3 100%',
      'Weight': '1.85 kg (4.08 lbs)',
      'Operating System': 'Windows 11 Home'
    },
    reviews: [
      { id: '1', user: 'GamerX', rating: 5, comment: 'This OLED screen is incredible. HDR games look out of this world, and it handles everything I throw at it at max settings.', date: '2026-06-15' },
      { id: '2', user: 'Sarah L.', rating: 4, comment: 'Extremely thin and light for an RTX 4080 laptop. It gets a bit hot under full load, but the fans aren\'t too loud.', date: '2026-06-28' }
    ]
  },
  {
    id: 'macbook-air',
    name: 'Apple MacBook Air 15" M3 (2024)',
    tagline: 'Strikingly thin. Hard to resist.',
    price: 1299,
    originalPrice: 1299,
    discount: 0,
    stock: 12,
    description: 'The 15-inch MacBook Air is superlight and measures under half an inch thin, so you can take it anywhere. Built with the next-generation M3 chip, it offers blazing-fast performance and up to 18 hours of battery life to breeze through work and play.',
    image: '/images/macbook-air.jpg',
    category: 'Ultrabook',
    brand: 'Apple',
    rating: 4.9,
    reviewsCount: 208,
    features: [
      'Supercharged Apple M3 chip with 8-core CPU and 10-core GPU',
      'Up to 18 hours of battery life to last all day',
      'Stunning 15.3-inch Liquid Retina display supporting 1 billion colors',
      'Fanless design for completely silent operation'
    ],
    specifications: {
      'Processor': 'Apple M3 Chip (8-core CPU, 16-core Neural Engine)',
      'RAM': '16GB Unified Memory',
      'Storage': '512GB Solid State Drive (SSD)',
      'Graphics': 'Apple M3 Integrated 10-core GPU',
      'Display': '15.3" Liquid Retina display (2880 x 1864) IPS, 500 nits',
      'Weight': '1.51 kg (3.3 lbs)',
      'Operating System': 'macOS Sequoia'
    },
    reviews: [
      { id: '1', user: 'DevLin', rating: 5, comment: 'Best laptop for daily productivity. Silent, never gets hot, and the battery literally lasts me 2 full workdays.', date: '2026-05-19' },
      { id: '2', user: 'Amelia Rose', rating: 5, comment: 'The larger 15-inch screen is perfect. Sound quality is amazing for how thin it is.', date: '2026-06-02' }
    ]
  },
  {
    id: 'dell-xps',
    name: 'Dell XPS 13 9340 (2024)',
    tagline: 'Iconic Design. Immersive Experience.',
    price: 999,
    originalPrice: 1199,
    discount: 200,
    stock: 5,
    description: 'Crafted with CNC-machined aluminum and Gorilla Glass 3, the Dell XPS 13 offers a premium touch experience and beautiful display. Its zero-lattice keyboard, seamless glass haptic touchpad, and capacitive touch function row offer a futuristic, minimalist feel.',
    image: '/images/dell-xps.jpg',
    category: 'Ultrabook',
    brand: 'Dell',
    rating: 4.4,
    reviewsCount: 95,
    features: [
      'Intel Core Ultra 7 processor with dedicated NPU engine for AI workflows',
      'Seamless capacitive touch function row and glass touchpad',
      'InfinityEdge display with 4-sided narrow bezels',
      'Dual Thunderbolt 4 ports with Power Delivery and DisplayPort'
    ],
    specifications: {
      'Processor': 'Intel Core Ultra 7 155H (16 Cores, Up to 4.8GHz)',
      'RAM': '16GB LPDDR5X-6400 (Onboard)',
      'Storage': '512GB PCIe 4.0 NVMe SSD',
      'Graphics': 'Intel Arc Graphics (Integrated)',
      'Display': '13.4" FHD+ (1920x1200) InfinityEdge, 500 nits, 120Hz',
      'Weight': '1.19 kg (2.6 lbs)',
      'Operating System': 'Windows 11 Pro'
    },
    reviews: [
      { id: '1', user: 'John Doe', rating: 4, comment: 'Incredible keyboard design, although the capacitive touch bar takes some time to adapt. Battery life is decent.', date: '2026-04-12' },
      { id: '2', user: 'TechEnthusiast', rating: 4, comment: 'Looks beautiful and weighs next to nothing. Very bright screen.', date: '2026-05-30' }
    ]
  },
  {
    id: 'thinkpad-x1',
    name: 'Lenovo ThinkPad X1 Carbon Gen 12',
    tagline: 'The Ultimate Professional Workhorse',
    price: 1749,
    originalPrice: 1899,
    discount: 150,
    stock: 4,
    description: 'The legendary X1 Carbon remains the gold standard for enterprise laptops. Formed with woven carbon fiber top cover, it combines military-grade durability with an unmatched tactile typing experience and cutting-edge security.',
    image: '/images/thinkpad-x1.jpg',
    category: 'Business',
    brand: 'Lenovo',
    rating: 4.7,
    reviewsCount: 112,
    features: [
      'Ultralight carbon-fiber weave chassis weighing just 2.42 lbs',
      'World-famous ThinkPad ergonomic keyboard with TrackPoint',
      'Enterprise-grade security: ThinkShield, dTPM 2.0, Match-on-Chip Fingerprint',
      'Exceptional thermal engineering with dual fan dissipation'
    ],
    specifications: {
      'Processor': 'Intel Core Ultra 7 155U (12 Cores, Up to 4.8GHz)',
      'RAM': '32GB LPDDR5X-6400 (Dual Channel)',
      'Storage': '1TB PCIe 4.0 NVMe Opal2 SSD',
      'Graphics': 'Intel Graphics (Integrated)',
      'Display': '14.0" WUXGA (1920x1200) IPS Anti-glare, 400 nits',
      'Weight': '1.09 kg (2.42 lbs)',
      'Operating System': 'Windows 11 Pro'
    },
    reviews: [
      { id: '1', user: 'CorporateIT', rating: 5, comment: 'ThinkPad keyboard is unmatched as always. 32GB RAM makes virtualization and local compilation a breeze.', date: '2026-06-20' },
      { id: '2', user: 'David V.', rating: 4, comment: 'Lightweight, durable, lots of ports (HDMI, USB-A, USB-C) which is rare on thin laptops today. Excellent build quality.', date: '2026-06-25' }
    ]
  },
  {
    id: 'hp-victus',
    name: 'HP Victus 15 Gaming Laptop',
    tagline: 'High Performance. Budget Friendly.',
    price: 699,
    originalPrice: 799,
    discount: 100,
    stock: 8,
    description: 'Keep up with the biggest games and the best players. The HP Victus 15 mixes desktop power with laptop mobility. Designed with a sophisticated matte finish, this device contains advanced thermal designs to keep operations cool during intensive gaming.',
    image: '/images/hp-victus.jpg',
    category: 'Budget',
    brand: 'HP',
    rating: 4.5,
    reviewsCount: 88,
    features: [
      'NVIDIA GeForce RTX 4050 Laptop GPU for smooth gaming visuals',
      'AMD Ryzen 5 hexa-core high performance processor',
      '15.6" Full HD display with 144Hz high refresh rate',
      'Upgraded cooling system with larger vents and dual pipes'
    ],
    specifications: {
      'Processor': 'AMD Ryzen 5 7535HS (6 Cores, Up to 4.55GHz)',
      'RAM': '16GB DDR5-4800 MHz (2 x 8GB)',
      'Storage': '512GB PCIe Gen4 NVMe M.2 SSD',
      'Graphics': 'NVIDIA GeForce RTX 4050 (6GB GDDR6)',
      'Display': '15.6" diagonal, FHD (1920 x 1080), 144 Hz, IPS, micro-edge',
      'Weight': '2.29 kg (5.06 lbs)',
      'Operating System': 'Windows 11 Home'
    },
    reviews: [
      { id: '1', user: 'GamerBudget', rating: 5, comment: 'Outstanding performance for under $700. Runs Esports games like Valorant and CS2 easily at 144+ FPS.', date: '2026-05-14' },
      { id: '2', user: 'Tyler K.', rating: 4, comment: 'Keyboard feels nice and numeric pad is useful. Battery life is quite poor when gaming, but expected.', date: '2026-06-11' }
    ]
  },
  {
    id: 'acer-swift',
    name: 'Acer Swift Go 14 Touch (2024)',
    tagline: 'Everyday Portability. Interactive Touch Screen.',
    price: 499,
    originalPrice: 599,
    discount: 100,
    stock: 2,
    description: 'Designed for everyday multi-taskers, the Acer Swift Go 14 features a highly responsive IPS touchscreen, slim aluminum frame, and an array of useful connectivity options. With its lightweight body, it slides easily into any student backpack.',
    image: '/images/acer-swift.jpg',
    category: 'Budget',
    brand: 'Acer',
    rating: 4.3,
    reviewsCount: 71,
    features: [
      'Responsive multi-touch IPS display panel',
      'Intel Core i5 processor for reliable everyday multitasking',
      'Fast charging battery - up to 4 hours of use in 30 minutes',
      'Widescreen QHD webcam with temporal noise reduction'
    ],
    specifications: {
      'Processor': 'Intel Core i5-13420H (8 Cores, Up to 4.6GHz)',
      'RAM': '8GB LPDDR5 (Onboard)',
      'Storage': '512GB PCIe NVMe SSD',
      'Graphics': 'Intel UHD Graphics (Integrated)',
      'Display': '14.0" Full HD (1920 x 1200) multi-touch IPS, 300 nits',
      'Weight': '1.25 kg (2.75 lbs)',
      'Operating System': 'Windows 11 Home'
    },
    reviews: [
      { id: '1', user: 'StudentLife', rating: 5, comment: 'Perfect college laptop. Light, has a touchscreen for reading and marking up PDFs, and is extremely affordable.', date: '2026-06-03' },
      { id: '2', user: 'PickyUser', rating: 3, comment: 'Performance is fine, but the 8GB RAM is soldered and cannot be upgraded, which limits future use.', date: '2026-06-22' }
    ]
  }
];
