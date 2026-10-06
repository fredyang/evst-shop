import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductsDataService {
  private readonly products: Product[] = [
    {
      id: 'prod-1',
      name: 'AcousticPro Wireless ANC Headphones',
      tagline: 'High-fidelity audio with hybrid active noise cancellation',
      description:
        'Engineered for true audiophiles and commuters alike. Featuring custom 40mm beryllium drivers, 38-hour battery life, and crystal-clear environmental mics for seamless hands-free calling.',
      price: 249.99,
      originalPrice: 299.99,
      rating: 4.8,
      reviewCount: 342,
      category: 'Electronics',
      imageUrl:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      stock: 18,
      isBestSeller: true,
      tags: ['audio', 'wireless', 'noise-cancelling', 'headphones'],
      features: [
        '38-Hour Battery with Fast Charge (10 min = 5 hours)',
        'Hybrid Active Noise Cancellation with Transparency Mode',
        'Multi-point Bluetooth 5.3 connection',
        'Ultra-soft memory foam ear cushions',
      ],
      reviews: [
        {
          id: 'r1',
          author: 'David Chen',
          rating: 5,
          date: '2026-09-15',
          comment:
            'Best noise cancellation I have experienced. Extremely comfortable on long flights.',
        },
        {
          id: 'r2',
          author: 'Elena Rostova',
          rating: 4,
          date: '2026-09-28',
          comment: 'Crisp treble and deep bass. Battery life is as advertised.',
        },
      ],
    },
    {
      id: 'prod-2',
      name: 'Lumina Smartwatch Series 6',
      tagline: 'Titanium chassis with all-day health tracking and AMOLED display',
      description:
        'Stay ahead of your health goals with continuous SpO2, ECG monitoring, sleep architecture analysis, and over 100 sport tracking modes in an aircraft-grade titanium body.',
      price: 199.5,
      originalPrice: 229.0,
      rating: 4.6,
      reviewCount: 185,
      category: 'Electronics',
      imageUrl:
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      stock: 24,
      isNew: true,
      tags: ['smartwatch', 'fitness', 'wearable', 'waterproof'],
      features: [
        '1.43-inch Always-On Retina AMOLED Display',
        '5ATM Water Resistance (swimming ready)',
        'Advanced optical heart rate and biometrics sensors',
        'Up to 14 days of typical use battery',
      ],
      reviews: [
        {
          id: 'r3',
          author: 'Marcus Vance',
          rating: 5,
          date: '2026-08-20',
          comment:
            'The battery easily lasts 10 days with heavy usage. Screen is gorgeous under bright sunlight.',
        },
      ],
    },
    {
      id: 'prod-3',
      name: 'KeyCraft Pro Custom Mechanical Keyboard',
      tagline: 'Hot-swappable tactile switches with gasket mount dampening',
      description:
        'Designed for programmers, writers, and enthusiasts. CNC anodized aluminum case, pre-lubed switches, South-facing RGB backlighting, and full QMK/VIA key remapping support.',
      price: 145.0,
      originalPrice: 170.0,
      rating: 4.9,
      reviewCount: 420,
      category: 'Electronics',
      imageUrl:
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
      stock: 12,
      isBestSeller: true,
      tags: ['keyboard', 'mechanical', 'custom', 'desktop'],
      features: [
        'Gasket Mount structure with Poron sound dampeners',
        'Pre-lubed custom tactile switches',
        'Hot-swappable 3/5-pin PCB',
        'Detachable braided Type-C cable',
      ],
      reviews: [
        {
          id: 'r4',
          author: 'Sarah Jenkins',
          rating: 5,
          date: '2026-09-02',
          comment: 'Typing on this is pure ASMR joy. Solid aluminum body, zero hollow ping.',
        },
      ],
    },
    {
      id: 'prod-4',
      name: 'Organic Heavyweight Fleece Hoodie',
      tagline: '450 GSM combed cotton with relaxed tailor-fit',
      description:
        'Crafted from 100% GOTS-certified organic cotton. Pre-shrunk French terry interior with double-needle ribbed hems, deep kangaroo pocket, and double-layered hood.',
      price: 88.0,
      rating: 4.7,
      reviewCount: 96,
      category: 'Fashion',
      imageUrl:
        'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
      stock: 35,
      isNew: true,
      tags: ['apparel', 'hoodie', 'organic', 'comfort'],
      features: [
        '100% GOTS Organic Combed Cotton (450 GSM)',
        'Pre-shrunk fabric to prevent post-wash shrinkage',
        'Zero chemical dyes, eco-friendly water-based wash',
        'Reinforced shoulder seam binding',
      ],
      reviews: [
        {
          id: 'r5',
          author: 'Liam Miller',
          rating: 5,
          date: '2026-09-22',
          comment: 'The weight of this hoodie is unbelievable. Luxury quality at a fair price.',
        },
      ],
    },
    {
      id: 'prod-5',
      name: 'Urban Minimalist Leather Sneakers',
      tagline: 'Italian full-grain calfskin with cushioned Margom soles',
      description:
        'Timeless, clean silhouettes tailored for versatile daily wear. Hand-stitched full-grain Italian leather lined with butter-soft calfskin and shock-absorbing removable footbeds.',
      price: 135.0,
      originalPrice: 160.0,
      rating: 4.5,
      reviewCount: 148,
      category: 'Fashion',
      imageUrl:
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80',
      stock: 14,
      tags: ['shoes', 'sneakers', 'leather', 'minimalist'],
      features: [
        'Premium Italian Full-Grain Leather upper',
        'Authentic Margom vulcanized rubber outsole',
        'Orthopedic memory foam insoles',
        'Includes waxed cotton spare laces',
      ],
      reviews: [
        {
          id: 'r6',
          author: 'Carlos Gomez',
          rating: 4,
          date: '2026-07-11',
          comment: 'Very sharp look with chinos or raw denim. Break-in took only 2 days.',
        },
      ],
    },
    {
      id: 'prod-6',
      name: 'Polarized Aviator Sunglasses',
      tagline: 'Titanium-alloy lightweight frames with UV400 TAC lenses',
      description:
        'Classic aviator styling re-imagined with ultra-light aerospace titanium. Blocks 100% of UVA/UVB rays with multi-layer glare reduction and hydrophobic scratch-resistant coating.',
      price: 65.0,
      rating: 4.8,
      reviewCount: 210,
      category: 'Fashion',
      imageUrl:
        'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80',
      stock: 40,
      isBestSeller: true,
      tags: ['eyewear', 'sunglasses', 'polarized', 'summer'],
      features: [
        'Aerospace Titanium ultralight alloy frame (under 18g)',
        'Cat-3 Polarized UV400 protection lenses',
        'Adjustable soft silicone nose cushions',
        'Includes hard leather carrying case and microfiber cloth',
      ],
      reviews: [
        {
          id: 'r7',
          author: 'Sophia Turner',
          rating: 5,
          date: '2026-08-30',
          comment:
            'Lightweight on the bridge of the nose. Optical clarity is fantastic while driving.',
        },
      ],
    },
    {
      id: 'prod-7',
      name: 'Artisan Matte Ceramic Pour-Over Set',
      tagline: 'Hand-thrown stoneware dripper with insulated glass carafe',
      description:
        'Elevate your morning coffee ritual. Precision interior spiral ribs promote uniform extraction, paired with heat-resistant borosilicate glass carafe and acacia wood coaster.',
      price: 52.0,
      rating: 4.9,
      reviewCount: 310,
      category: 'Home & Living',
      imageUrl:
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
      stock: 22,
      tags: ['coffee', 'kitchen', 'ceramic', 'breakfast'],
      features: [
        'Handcrafted high-fire stoneware ceramic dripper',
        '600ml borosilicate glass heatproof decanter',
        'Optimal 60-degree conic angle for balanced flavor flow',
        'Dishwasher-safe and food-grade certified',
      ],
      reviews: [
        {
          id: 'r8',
          author: 'Kenji Sato',
          rating: 5,
          date: '2026-09-18',
          comment:
            'Produces the cleanest, brightest cups of single-origin beans. Beautiful countertop piece.',
        },
      ],
    },
    {
      id: 'prod-8',
      name: 'Aura Minimalist LED Desk Lamp',
      tagline: 'Circadian color temperature tuning with wireless charging pad',
      description:
        'Modern architectural aluminum arm with touch slider brightness control. Built-in 15W Qi wireless quick-charging base and flicker-free eye care lighting calibrated for deep work.',
      price: 79.99,
      originalPrice: 95.0,
      rating: 4.6,
      reviewCount: 92,
      category: 'Home & Living',
      imageUrl:
        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80',
      stock: 19,
      tags: ['lighting', 'desk', 'workspace', 'home-office'],
      features: [
        '5 Color Temperatures (2700K - 6500K) + Stepless Dimming',
        'Integrated 15W Fast Qi Wireless Phone Charger',
        'Multi-angle folding aluminum alloy hinges',
        'Auto-shutoff 45-minute focus timer',
      ],
      reviews: [
        {
          id: 'r9',
          author: 'Rachel Adams',
          rating: 5,
          date: '2026-07-29',
          comment: 'Perfect for late-night desk sessions without straining my eyes.',
        },
      ],
    },
    {
      id: 'prod-9',
      name: 'Nordic Wool Throw Blanket',
      tagline: '100% New Zealand lambswool with herringbone weave',
      description:
        'Wrap up in natural breathable warmth. Woven by historic Scandinavian mills with naturally moisture-wicking and hypoallergenic pure lambswool, finished with fringed edges.',
      price: 64.0,
      rating: 4.8,
      reviewCount: 114,
      category: 'Home & Living',
      imageUrl:
        'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80',
      stock: 16,
      tags: ['decor', 'blanket', 'wool', 'cozy'],
      features: [
        '100% Pure New Zealand Lambswool',
        'Dimensions: 140cm x 200cm (55" x 79")',
        'Naturally fire-retardant and odor-resistant',
        'Hand-twisted fringe hem detail',
      ],
      reviews: [
        {
          id: 'r10',
          author: 'Emma Watson',
          rating: 5,
          date: '2026-09-12',
          comment: 'So warm yet breathable. Doesn’t scratch or shed like cheaper wool.',
        },
      ],
    },
    {
      id: 'prod-10',
      name: 'Apex Trail 32L Weatherproof Backpack',
      tagline: 'Cordura ripstop nylon with ergonomic suspension harness',
      description:
        'Built for mountain trails and city bike commutes. Waterproof YKK AquaGuard zippers, padded 16" laptop sleeve, external hydration bladder port, and stowable rain cover.',
      price: 119.0,
      originalPrice: 140.0,
      rating: 4.9,
      reviewCount: 268,
      category: 'Wellness & Outdoor',
      imageUrl:
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
      stock: 28,
      isBestSeller: true,
      tags: ['backpack', 'hiking', 'travel', 'outdoor'],
      features: [
        '500D CORDURA waterproof ripstop fabric',
        'Air-mesh breathable back panel & contoured shoulder straps',
        'Suspended protective sleeve for up to 16" MacBook Pro',
        'Integrated high-visibility rain poncho included',
      ],
      reviews: [
        {
          id: 'r11',
          author: 'Brian O’Connor',
          rating: 5,
          date: '2026-09-05',
          comment: 'Survived a torrential downpour in Oregon with zero moisture inside.',
        },
      ],
    },
    {
      id: 'prod-11',
      name: 'EcoGrip Pro Natural Rubber Yoga Mat',
      tagline: '5mm dense cushioning with laser-etched alignment guides',
      description:
        'Sustainably harvested non-slip natural tree rubber with an ultra-absorbent polyurethane top coat that increases grip the more you sweat. Zero PVC or toxic plasticizers.',
      price: 72.0,
      rating: 4.7,
      reviewCount: 160,
      category: 'Wellness & Outdoor',
      imageUrl:
        'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&auto=format&fit=crop&q=80',
      stock: 25,
      isNew: true,
      tags: ['yoga', 'fitness', 'wellness', 'eco-friendly'],
      features: [
        'Non-slip wet grip textured polyurethane surface',
        '5mm high-density natural tree rubber base for joint support',
        'Laser-etched body alignment lines',
        'Complimentary cotton carrying strap included',
      ],
      reviews: [
        {
          id: 'r12',
          author: 'Chloe Dupont',
          rating: 5,
          date: '2026-08-14',
          comment: 'Best grip for hot vinyasa. Doesn’t bunch up or slip on hardwood floors.',
        },
      ],
    },
    {
      id: 'prod-12',
      name: 'HydroShield Insulated Bottle 32oz',
      tagline: 'Triple-wall vacuum insulation keeps ice cold for 24 hours',
      description:
        '18/8 food-grade stainless steel with durable powder-coat finish. Features a leakproof dual-spout magnetic chug lid, condensation-free outer surface, and wide ice-cube opening.',
      price: 36.0,
      rating: 4.8,
      reviewCount: 520,
      category: 'Wellness & Outdoor',
      imageUrl:
        'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
      stock: 55,
      isBestSeller: true,
      tags: ['bottle', 'water', 'hydration', 'outdoor'],
      features: [
        'Triple-walled vacuum insulation: 24h cold / 12h piping hot',
        '18/8 Pro-Grade Stainless Steel (100% BPA Free)',
        'Magnetic quick-twist cap stays out of your face when drinking',
        'Fits standard car cup holders and gym equipment',
      ],
      reviews: [
        {
          id: 'r13',
          author: 'Jessica Lee',
          rating: 5,
          date: '2026-09-20',
          comment:
            'Left it inside a hot car all afternoon and ice was still floating. Indispensable!',
        },
      ],
    },
  ];

  getProducts(): Observable<Product[]> {
    // Simulating realistic network latency of 300ms
    return of([...this.products]).pipe(delay(300));
  }

  getProductById(id: string): Observable<Product | undefined> {
    const prod = this.products.find((p) => p.id === id);
    return of(prod).pipe(delay(150));
  }
}
