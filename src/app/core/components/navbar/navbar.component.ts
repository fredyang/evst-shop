import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { cartViews } from '../../../features/cart/evst/cart.state';
import { wishlistViews } from '../../../features/wishlist/evst/wishlist.state';
import { productsViews } from '../../../features/products/evst/products.state';
import { fromNavbar } from '../../../features/ui/evst/ui.events';
import { uiViews } from '../../../features/ui/evst/ui.state';
import { ProductCategory } from '../../models/product.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Top Announcement Bar -->
    <aside class="announcement-bar" aria-label="Special Offers">
      <div class="announcement-content">
        <span
          >✨ <strong>SUMMER SALE:</strong> Get 20% OFF using promo code <strong>SAVE20</strong> |
          Free US Shipping over $75</span
        >
      </div>
    </aside>

    <!-- Main Navigation Header -->
    <header class="main-header">
      <div class="header-container">
        <!-- Logo -->
        <a routerLink="/" class="brand-logo" (click)="onLogoClick()">
          <div class="logo-mark">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <span class="brand-text">Nova<span>Mart</span></span>
        </a>

        <!-- Search Bar -->
        <div class="search-container">
          <svg
            class="search-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            class="search-input"
            placeholder="Search audio, watches, backpacks, apparel..."
            [value]="searchQuery()"
            (input)="onSearchInput($event)"
            aria-label="Search products"
          />
          @if (searchQuery()) {
            <button class="clear-search-btn" (click)="clearSearch()" aria-label="Clear search">
              &times;
            </button>
          }
        </div>

        <!-- Action Items (Wishlist & Cart & Mobile Toggle) -->
        <div class="header-actions">
          <!-- Wishlist Button -->
          <button
            class="action-btn"
            (click)="openWishlist()"
            aria-label="View Wishlist"
            title="View Wishlist"
          >
            <div class="icon-wrap">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                />
              </svg>
              @if (wishlistCount() > 0) {
                <span class="badge badge-accent animate-fade">{{ wishlistCount() }}</span>
              }
            </div>
            <span class="action-label">Wishlist</span>
          </button>

          <!-- Cart Button -->
          <button
            class="action-btn cart-btn"
            (click)="openCart()"
            aria-label="View Cart"
            title="View Cart"
          >
            <div class="icon-wrap">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              @if (cartCount() > 0) {
                <span class="badge badge-primary animate-fade">{{ cartCount() }}</span>
              }
            </div>
            <div class="cart-details">
              <span class="cart-title">Cart</span>
              <span class="cart-subtotal">\${{ cartSubtotal().toFixed(2) }}</span>
            </div>
          </button>

          <!-- Mobile Nav Toggle -->
          <button
            class="mobile-toggle"
            (click)="toggleMobileMenu()"
            aria-label="Toggle Navigation Menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Categories Sub-nav -->
      <nav class="categories-nav" [class.mobile-open]="isMobileNavOpen()">
        <div class="nav-container">
          @for (cat of categories; track cat) {
            <button
              class="cat-link"
              [class.active]="selectedCategory() === cat"
              (click)="selectCategory(cat)"
            >
              {{ cat }}
            </button>
          }
        </div>
      </nav>
    </header>
  `,
  styles: [
    `
      .announcement-bar {
        background: linear-gradient(90deg, #312e81 0%, #4338ca 50%, #4f46e5 100%);
        color: #ffffff;
        font-size: 0.8rem;
        padding: 7px 16px;
        text-align: center;
        letter-spacing: 0.02em;
      }
      .announcement-content strong {
        color: #38bdf8;
      }

      .main-header {
        position: sticky;
        top: 0;
        z-index: 1000;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(12px);
        border-bottom: 1px solid var(--border-color);
        box-shadow: var(--shadow-sm);
      }
      .header-container {
        max-width: 1280px;
        margin: 0 auto;
        padding: 12px 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
      }

      /* Brand Logo */
      .brand-logo {
        display: flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
      }
      .logo-mark {
        width: 40px;
        height: 40px;
        background: linear-gradient(135deg, var(--primary-600) 0%, #7c3aed 100%);
        color: #ffffff;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 10px -2px rgba(79, 70, 229, 0.4);
      }
      .brand-text {
        font-family: var(--font-display);
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--slate-900);
        letter-spacing: -0.03em;
      }
      .brand-text span {
        color: var(--primary-600);
      }

      /* Search Bar */
      .search-container {
        flex: 1;
        max-width: 520px;
        position: relative;
        display: flex;
        align-items: center;
      }
      .search-icon {
        position: absolute;
        left: 14px;
        color: var(--slate-400);
        pointer-events: none;
      }
      .search-input {
        width: 100%;
        padding: 10px 38px 10px 42px;
        background: var(--slate-100);
        border: 1px solid transparent;
        border-radius: 9999px;
        color: var(--slate-800);
        font-size: 0.9rem;
        outline: none;
        transition: all 0.2s ease;
      }
      .search-input:focus {
        background: #ffffff;
        border-color: var(--primary-500);
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
      }
      .clear-search-btn {
        position: absolute;
        right: 12px;
        color: var(--slate-400);
        font-size: 1.2rem;
        padding: 0 4px;
        line-height: 1;
      }

      /* Header Actions */
      .header-actions {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .action-btn {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 14px;
        border-radius: var(--radius-md);
        color: var(--slate-700);
        transition: all 0.15s ease;
        position: relative;
      }
      .action-btn:hover {
        background: var(--slate-100);
        color: var(--primary-600);
      }
      .icon-wrap {
        position: relative;
        display: flex;
        align-items: center;
      }
      .badge {
        position: absolute;
        top: -8px;
        right: -10px;
        font-size: 0.7rem;
        font-weight: 700;
        color: #ffffff;
        padding: 2px 6px;
        border-radius: 9999px;
        min-width: 18px;
        text-align: center;
        border: 2px solid #ffffff;
      }
      .badge-primary {
        background: var(--primary-600);
      }
      .badge-accent {
        background: #ec4899;
      }

      .action-label {
        font-size: 0.9rem;
        font-weight: 600;
      }

      .cart-btn {
        background: var(--slate-50);
        border: 1px solid var(--slate-200);
      }
      .cart-btn:hover {
        border-color: var(--primary-500);
      }
      .cart-details {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        line-height: 1.2;
      }
      .cart-title {
        font-size: 0.75rem;
        color: var(--slate-500);
        font-weight: 500;
      }
      .cart-subtotal {
        font-size: 0.9rem;
        font-weight: 700;
        color: var(--slate-900);
      }

      .mobile-toggle {
        display: none;
        padding: 8px;
        color: var(--slate-700);
      }

      /* Categories Sub-nav */
      .categories-nav {
        background: #ffffff;
        border-top: 1px solid var(--border-color);
      }
      .nav-container {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 24px;
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .nav-container::-webkit-scrollbar {
        display: none;
      }
      .cat-link {
        padding: 10px 14px;
        font-size: 0.88rem;
        font-weight: 600;
        color: var(--slate-600);
        white-space: nowrap;
        position: relative;
        transition: color 0.15s ease;
        border-bottom: 2px solid transparent;
      }
      .cat-link:hover {
        color: var(--primary-600);
      }
      .cat-link.active {
        color: var(--primary-600);
        border-bottom-color: var(--primary-600);
      }

      @media (max-width: 840px) {
        .action-label,
        .cart-details {
          display: none;
        }
        .mobile-toggle {
          display: block;
        }
        .categories-nav {
          display: none;
        }
        .categories-nav.mobile-open {
          display: block;
        }
        .nav-container {
          flex-direction: column;
          padding: 12px 24px;
        }
      }
    `,
  ],
})
export class NavbarComponent {
  readonly cartCount = cartViews.itemCount.signal();
  readonly cartSubtotal = cartViews.subtotal.signal();
  readonly wishlistCount = wishlistViews.itemCount.signal();
  readonly searchQuery = productsViews.searchQuery.signal();
  readonly selectedCategory = productsViews.selectedCategory.signal();
  readonly isMobileNavOpen = uiViews.isMobileNavOpen.signal();

  readonly categories: ProductCategory[] = [
    'All',
    'Electronics',
    'Fashion',
    'Home & Living',
    'Wellness & Outdoor',
  ];

  constructor(private router: Router) {}

  onSearchInput(event: Event): void {
    const query = (event.target as HTMLInputElement).value;
    fromNavbar.searchQueryChanged.publish({ query });
  }

  clearSearch(): void {
    fromNavbar.searchCleared.publish();
  }

  selectCategory(category: ProductCategory): void {
    fromNavbar.categorySelected.publish({ category });
    this.router.navigate(['/']);
  }

  openCart(): void {
    fromNavbar.cartDrawerOpened.publish();
  }

  openWishlist(): void {
    fromNavbar.wishlistDrawerOpened.publish();
  }

  toggleMobileMenu(): void {
    fromNavbar.mobileMenuToggled.publish();
  }

  onLogoClick(): void {
    fromNavbar.homeSelected.publish();
  }
}
