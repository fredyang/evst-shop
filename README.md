# NovaMart — E-Commerce Application with Angular & EVST

An e-commerce online shopping application built with **Angular 22** and **[EVST (`@evst/store`)](https://github.com/fredyang/evst)**, an event-driven facade for NgRx Store.

---

## 🌟 What is EVST?

**EVST** organizes feature code around four clear concepts:

| Concept   | Role                                                                                                                                                    | Example in NovaMart                                                  |
| :-------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------- |
| **Event** | Describes something that happened at an authoritative source. Created with `events()`, published via `.publish()`.                                      | `fromProductCard.addToCart.publish({ product })`                     |
| **View**  | Exposes read-only state to consumers as Angular Signals or Observables. Created with `state.views` or `view()`.                                         | `readonly cartCount = cartViews.itemCount.signal()`                  |
| **State** | Handles events via pure state transitions and exposes Views. Created with `state().withViews().on()`.                                                   | `cartState.on(fromProductCard.addToCart, (current, payload) => ...)` |
| **Task**  | Handles events, executes asynchronous or imperative side-effects (API, storage, timers), and returns outcome events. Created with `tasks((on) => ...)`. | `on(fromCheckoutPage.submitOrder, (pipe) => ...)`                    |

---

## 🚀 Key Features

1. **Product Catalog & Browsing**:
   - 12 curated products across **Electronics**, **Fashion**, **Home & Living**, and **Wellness & Outdoor**.
   - Real-time search query filtering with instant reactivity.
   - Category filtering & badge chips (🔥 On Sale, ✨ New Arrivals, 📦 In Stock).
   - Price range slider ($30 – $300) and multi-attribute sorting (Featured, Price Low/High, Rating, Popularity).
   - Quick-view product modal with high-res images, bullet highlights, verified reviews, and quantity selection.

2. **Shopping Cart & Promotions**:
   - Slide-over cart drawer with animated backdrop blur.
   - Interactive line items with increment/decrement steppers and removal.
   - **Free Shipping Progress Tracker**: Visual progress bar toward the $75 free shipping threshold.
   - **Promo Code Engine**: Try `SAVE20` (20% off), `FREESHIP` (free shipping), or `WELCOME10` ($10 off orders over $40).
   - Real-time EVST View calculations for subtotal, discount, shipping, tax (8%), and grand total.
   - LocalStorage synchronization via EVST tasks for cart persistence across refreshes.

3. **Wishlist**:
   - Save favorite products with one click on any card or detail modal.
   - Live wishlist badge count in the header.
   - Slide-over wishlist drawer allowing direct "Move to Cart" operations.

4. **Multi-Step Checkout & Order Processing**:
   - 4-step accordion checkout:
     1. Shipping address (validated)
     2. Delivery speed selection (Standard, Express, Overnight)
     3. Payment details (secure simulation)
     4. Order review and confirmation
   - Async order submission task with loading spinner and simulated latency.
   - Order confirmation screen (`/order-success/:id`) with generated order ID, delivery estimate, itemized receipt, and shipping destination.
   - Automatic cart clearance upon successful order.

5. **Toast Notification System**:
   - Notification toasts for adding to cart, saving to wishlist, promo code results, and order completion.
   - Auto-dismissed after a configurable duration via RxJS timer task.

---

## 🏗️ Architecture & EVST Structure

```
src/app/
├── core/
│   ├── models/                   # TypeScript interfaces (Product, Cart, Order, Toast)
│   ├── services/                 # Data, Storage, and Checkout services
│   └── components/
│       ├── navbar/               # Global header with live signal badges & search
│       ├── footer/               # Footer & trust badges
│       └── toast-container/      # Floating notifications
├── features/
│   ├── products/
│   │   ├── evst/                 # products.events.ts, state.ts, tasks.ts, bundle.ts
│   │   ├── components/           # product-card, product-filter, product-detail-modal
│   │   └── pages/catalog-page/   # Hero banner & catalog grid
│   ├── cart/
│   │   ├── evst/                 # cart.events.ts, state.ts, tasks.ts, bundle.ts
│   │   └── components/           # cart-drawer
│   ├── wishlist/
│   │   ├── evst/                 # wishlist.events.ts, state.ts, tasks.ts, bundle.ts
│   │   └── components/           # wishlist-drawer
│   ├── checkout/
│   │   ├── evst/                 # checkout.events.ts, state.ts, tasks.ts, bundle.ts
│   │   └── pages/                # checkout-page, order-success-page
│   └── ui/
│       └── evst/                 # ui.events.ts, state.ts, tasks.ts, bundle.ts
├── app.bundle.ts                 # Combines all bundles with bundle(...)
├── app.config.ts                 # provideEvst() and appBundle.provide()
├── app.routes.ts                 # Route definitions with View Transitions
└── app.component.ts              # Root shell layout
```

---

## ⚡ EVST Highlights in this App

### 1. Consumer Components use Signals and Publish

Components do not inject `Store` or dispatch commands manually. They only read **Views as Signals** and publish **Events**:

```ts
@Component({ ... })
export class ProductCardComponent {
  // Read View as an Angular Signal:
  readonly wishlistIds = wishlistViews.itemIds.signal();

  // Publish Event directly from source:
  addToCart(event: Event): void {
    fromProductCard.addToCart.publish({ product: this.product, quantity: 1 });
  }
}
```

### 2. Derived Views with `withViews()`

Derived data like `grandTotal` or `filteredProducts` are memoized selectors exposed as Views:

```ts
export const cartState = state('cart', initialState).withViews(
  ({ subtotal, discountAmount, shippingFee, taxAmount }) => ({
    grandTotal: view(subtotal, discountAmount, shippingFee, taxAmount, (sub, disc, ship, tax) =>
      Math.max(0, sub - disc + ship + tax),
    ),
  }),
);
```

### 3. Asynchronous Tasks with Outcome Events

Tasks handle effects and map results into outcome events:

```ts
export const productsTasks = tasks((on) => ({
  loadProducts: on(fromProductsPage.enter, (pipe, service = inject(ProductsDataService)) =>
    pipe(
      switchMap(() =>
        service.getProducts().pipe(
          map((products) => fromProductsApi.loadedSuccess({ products })),
          catchError((err) => of(fromProductsApi.loadedFailure({ errorMsg: err.message }))),
        ),
      ),
    ),
  ),
}));
```

### 4. Zero-Hassle Unit Testing

Every State exposes `.reducer` directly. State transitions can be tested purely without injectors or Store mock setups:

```ts
it('adds item to cart on fromProductCard.addToCart', () => {
  const next = cartState.reducer(
    undefined,
    fromProductCard.addToCart({ product: mockProduct, quantity: 2 }),
  );
  expect(next.items[0].quantity).toBe(2);
});
```

---

## 🛠️ Getting Started

### Development Server

```bash
npm start
# or: ng serve
```

Navigate to `http://localhost:4200/`.

### Run Unit Tests

```bash
npm test -- --watch=false
```

All 5 test suites (17 tests) run via Vitest.

### Production Build

```bash
npm run build
```

Generates production assets in `dist/evst-shop/`.
