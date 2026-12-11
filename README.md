# EVST Shop — Event-First NgRx Demo

An e-commerce storefront built with **Angular 22**, **[EVST (`@evst/ngrx-store`)](https://github.com/fredyang/evst)**, and **`@evst/eslint-plugin`** to showcase event-first state management over NgRx Store.

---

## Why EVST?

Traditional NgRx apps often drift into treating Actions as imperative commands (`dispatch(loadProducts())`, `dispatch(showToast())`), spreading boilerplate across separate actions, reducers, selectors, and effects files.

**EVST** is a minimalist, event-driven facade over native NgRx Store built around four concepts:

| Concept   | Role                                                                                          | Example in EVST Shop                                                     |
| :-------- | :-------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------- |
| **Event** | Past-tense fact owned by its source (`events()`), published via `.publish()`.                 | `fromProductCard.addedToCart.publish({ product, quantity: 1 })`          |
| **View**  | Read-only memoized projection exposed as `.signal()` or `.observable()` (`evst().view()`).    | `readonly cartCount = cartViews.itemCount.signal()`                      |
| **State** | Named, pure state transitions reacting to events (`evst().state()`).                          | `addCartItem: on(fromProductCard.addedToCart, (current, payload) => ...)` |
| **Task**  | Async side effects and I/O reacting to events (`evst().task()`).                              | `loadProducts: on(fromCatalogPage.entered, (pipe) => ...)`               |

Two publishing constraints—enforced automatically by `@evst/eslint-plugin`—keep the architecture honest as the app grows:
- **One event, one publisher:** Each event is published from one call site only, preventing shared command actions.
- **One fact, one event:** Publishers report a single fact instead of orchestrating command sequences; interested State and Task handlers react independently.

---

## EVST Highlights in This App

### 1. Zero-Store Components (Inversion of Control)

Components never inject `Store`, call `store.dispatch()`, or orchestrate what happens next. They read **Views as Signals** and publish **Events** from their own source:

```ts
// src/app/features/products/components/product-card/product-card.component.ts
export class ProductCardComponent {
  readonly wishlistIds = wishlistViews.itemIds.signal();
  readonly isInWishlist = computed(() => this.wishlistIds().includes(this.product.id));

  addToCart(event: Event): void {
    event.stopPropagation();
    fromProductCard.addedToCart.publish({ product: this.product, quantity: 1 });
  }
}
```

### 2. Cohesive Feature Definitions (`evst().view().state().task()`)

Each feature defines its generated Views, derived Views, pure State transitions, and RxJS Tasks in a single composable `evst()` chain—eliminating separate reducer, selector, effect, and feature-bundle files:

```ts
// src/app/features/cart/evst/cart.state.ts
export const cartState = evst('cart', initialState)
  .view(({ items, promo }) => ({
    itemCount: view(items, (all) => all.reduce((acc, curr) => acc + curr.quantity, 0)),
    subtotal: view(items, (all) =>
      Number(all.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0).toFixed(2)),
    ),
    // ...discountAmount, shippingFee, taxAmount, grandTotal
  }))
  .state((on) => ({
    addCartItem: on(
      fromProductCard.addedToCart,
      fromProductDetailsModal.addedToCart,
      fromWishlistDrawer.itemMovedToCart,
      (current, { product, quantity = 1 }) => { /* pure state update */ },
    ),
    clearCart: on(fromCartDrawer.cleared, fromOrdersApi.orderPlacedSuccess, (current) => ({
      ...current,
      items: [],
      promo: null,
      promoError: null,
    })),
  }))
  .task((on, views) => ({
    saveToStorage: on(
      fromProductCard.addedToCart,
      fromProductDetailsModal.addedToCart,
      fromWishlistDrawer.itemMovedToCart,
      fromCartDrawer.quantityIncremented,
      fromCartDrawer.quantityDecremented,
      fromCartDrawer.itemRemoved,
      (pipe, storage = inject(StorageService)) =>
        pipe(
          withLatestFrom(views.items.observable()),
          tap(([, items]) => storage.setItem('novamart_cart', items)),
        ),
      { dispatch: false },
    ),
  }));
```

All features are registered in one place via `bundle(...)` ([app.bundle.ts](src/app/app.bundle.ts)) and `provideEvstStore()` ([app.config.ts](src/app/app.config.ts)).

### 3. Decoupled Cross-Feature Choreography

Because events are facts rather than commands, multiple features react to the same event independently with zero relay tasks:

- **`fromOrdersApi.orderPlacedSuccess`**: `checkout` records the order, navigates to `/order-success/:id`, and shows a confirmation toast; `cart` independently clears its state and removes persisted `localStorage` data.
- **`fromWishlistDrawer.itemMovedToCart`**: `wishlist` removes the item; `cart` adds it, persists storage, and notifies the user.
- **`fromNavbar.cartDrawerOpened` / `wishlistDrawerOpened`**: `cart` and `wishlist` each manage their own `isDrawerOpen` flag, closing automatically when the other drawer opens.

### 4. Clear Boundary Between EVST and Imperative Services

Not everything belongs in NgRx Store. Reusable imperative UI infrastructure—`ToastService`, `Router`, and `StorageService`—stays a plain Angular service called directly from `{ dispatch: false }` Tasks (and local component state like the mobile nav toggle uses a plain Angular `signal()`):

```ts
// src/app/features/checkout/evst/checkout.state.ts
onOrderSuccess: on(
  fromOrdersApi.orderPlacedSuccess,
  (pipe, router = inject(Router), toast = inject(ToastService)) =>
    pipe(
      tap(({ order }) => {
        router.navigate(['/order-success', order.id]);
        toast.show(
          `Order #${order.id} confirmed! Thank you for shopping with us.`,
          'success',
          4000,
        );
      }),
    ),
  { dispatch: false },
),
```

### 5. ESLint-Enforced Event Discipline

[eslint.config.mjs](eslint.config.mjs) enables `evst.configs['evst-ngrx']` from `@evst/eslint-plugin`, enforcing:
- `evst/event-group-source-prefix` (`fromXxx` source naming)
- `evst/event-publisher-ownership` (one call site per event across components and Tasks)
- `evst/no-sequential-event-publishes` (one fact, one event)
- `evst/no-unused-views`, `evst/no-unpublished-events`, `evst/no-unsubscribed-events`
- `evst/require-task-dispatch-false`

### 6. Pure Unit Testing Without Store Boilerplate

Every `evst()` definition exposes its native NgRx `.reducer`, so state transitions can be tested directly in Vitest without `TestBed` or mock stores:

```ts
it('should add item to cart on fromProductCard.addedToCart', () => {
  const next = cartState.reducer(
    undefined,
    fromProductCard.addedToCart({ product: mockProduct, quantity: 2 }),
  );
  expect(next.items[0].quantity).toBe(2);
});
```

---

## Project Structure

```text
src/app/
├── core/
│   ├── models/                   # Product, Cart, Order, Toast interfaces
│   ├── services/                 # ProductsDataService, CheckoutService, StorageService, ToastService
│   └── components/
│       ├── navbar/               # Header with live signal badges, search & navbar.events.ts
│       ├── footer/               # Footer & architecture summary
│       └── toast-container/      # Signal-driven toast stack backed by ToastService
├── features/
│   ├── products/
│   │   ├── evst/                 # products.events.ts, product-interaction.events.ts, products.state.ts
│   │   ├── components/           # product-card, product-filter, product-detail-modal
│   │   └── pages/catalog-page/   # Hero banner & catalog grid
│   ├── cart/
│   │   ├── evst/                 # cart.events.ts, cart.state.ts
│   │   └── components/           # cart-drawer
│   ├── wishlist/
│   │   ├── evst/                 # wishlist.events.ts, wishlist.state.ts
│   │   └── components/           # wishlist-drawer
│   └── checkout/
│       ├── evst/                 # checkout.events.ts, checkout.state.ts
│       └── pages/                # checkout-page, order-success-page
├── app.events.ts                 # fromAppShell.initialized
├── app.bundle.ts                 # bundle(productsState, cartState, wishlistState, checkoutState)
├── app.config.ts                 # provideEvstStore() + appBundle.provide()
├── app.routes.ts                 # Routes with View Transitions
└── app.component.ts              # Root shell layout
```

---

## Storefront Features

- **Product Catalog**: 12 products across 4 categories with live search, category tabs, badge filters (Sale, New, In Stock), price slider, sorting, and quick-view modal.
- **Shopping Cart & Promos**: Slide-over drawer, quantity steppers, free-shipping progress bar ($75 threshold), promo codes (`SAVE20`, `FREESHIP`, `WELCOME10`), derived subtotal/discount/shipping/tax/grand total Views, and `localStorage` persistence.
- **Wishlist**: One-click save/remove from cards or detail modal, live header badge, and slide-over drawer with "Move to Cart".
- **Multi-Step Checkout**: 4-step flow (shipping address, delivery speed, payment details, order review) with async order submission and confirmation receipt (`/order-success/:id`).

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:4200)
npm start

# Run EVST ESLint rules
npm run lint

# Run Vitest unit tests (5 suites, 17 tests)
npm test -- --watch=false

# Build for production (outputs to dist/evst-shop/)
npm run build
```
