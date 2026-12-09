import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../../core/models/product.model';
import { fromProductCard } from '../../evst/product-interaction.events';
import { wishlistViews } from '../../../wishlist/evst/wishlist.state';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="product-card" (click)="viewDetails()">
      <!-- Card Image & Badges -->
      <div class="image-wrapper">
        <img [src]="product.imageUrl" [alt]="product.name" loading="lazy" class="product-img" />

        <!-- Floating Badges -->
        <div class="badge-cluster">
          @if (product.isBestSeller) {
            <span class="badge badge-bestseller">Best Seller</span>
          }
          @if (product.isNew) {
            <span class="badge badge-new">New Arrival</span>
          }
          @if (product.originalPrice && product.originalPrice > product.price) {
            <span class="badge badge-sale">Sale</span>
          }
        </div>

        <!-- Wishlist Button -->
        <button
          class="wishlist-btn"
          [class.active]="isInWishlist()"
          (click)="toggleWishlist($event)"
          [attr.aria-label]="isInWishlist() ? 'Remove from wishlist' : 'Add to wishlist'"
          title="Save to wishlist"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            [attr.fill]="isInWishlist() ? '#ec4899' : 'none'"
            [attr.stroke]="isInWishlist() ? '#ec4899' : 'currentColor'"
            stroke-width="2"
          >
            <path
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
            />
          </svg>
        </button>

        <!-- Quick View Overlay Hint -->
        <div class="quick-view-overlay">
          <span>Quick View</span>
        </div>
      </div>

      <!-- Card Body -->
      <div class="card-body">
        <span class="category-tag">{{ product.category }}</span>
        <h3 class="product-title" [title]="product.name">{{ product.name }}</h3>
        <p class="product-tagline">{{ product.tagline }}</p>

        <!-- Rating & Reviews -->
        <div class="rating-row">
          <div class="stars" [attr.aria-label]="product.rating + ' stars'">
            @for (star of [1, 2, 3, 4, 5]; track star) {
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B">
                <polygon
                  points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                />
              </svg>
            }
          </div>
          <span class="rating-num">{{ product.rating }}</span>
          <span class="review-count">({{ product.reviewCount }})</span>
        </div>

        <!-- Price & Add To Cart Button -->
        <div class="card-footer">
          <div class="price-wrap">
            <span class="current-price">\${{ product.price.toFixed(2) }}</span>
            @if (product.originalPrice) {
              <span class="original-price">\${{ product.originalPrice.toFixed(2) }}</span>
            }
          </div>

          <button class="btn-add-cart" (click)="addToCart($event)" aria-label="Add to Cart">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  `,
  styles: [
    `
      .product-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        border: 1px solid var(--border-color);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        cursor: pointer;
        transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        position: relative;
      }
      .product-card:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-lg);
        border-color: var(--primary-100);
      }

      .image-wrapper {
        position: relative;
        width: 100%;
        height: 220px;
        overflow: hidden;
        background: var(--slate-100);
      }
      .product-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.4s ease;
      }
      .product-card:hover .product-img {
        transform: scale(1.05);
      }

      .badge-cluster {
        position: absolute;
        top: 12px;
        left: 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        z-index: 2;
      }
      .badge {
        font-size: 0.7rem;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 9999px;
        letter-spacing: 0.02em;
        text-transform: uppercase;
      }
      .badge-bestseller {
        background: #fef3c7;
        color: #b45309;
      }
      .badge-new {
        background: #e0e7ff;
        color: var(--primary-700);
      }
      .badge-sale {
        background: #fee2e2;
        color: #b91c1c;
      }

      .wishlist-btn {
        position: absolute;
        top: 12px;
        right: 12px;
        z-index: 2;
        width: 34px;
        height: 34px;
        border-radius: 9999px;
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--slate-600);
        box-shadow: var(--shadow-sm);
        transition: all 0.15s ease;
      }
      .wishlist-btn:hover {
        background: #ffffff;
        transform: scale(1.1);
        color: #ec4899;
      }
      .wishlist-btn.active {
        color: #ec4899;
      }

      .quick-view-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(to top, rgba(15, 23, 42, 0.75), transparent);
        padding: 20px 12px 10px;
        text-align: center;
        color: #ffffff;
        font-size: 0.8rem;
        font-weight: 600;
        opacity: 0;
        transform: translateY(10px);
        transition: all 0.2s ease;
      }
      .product-card:hover .quick-view-overlay {
        opacity: 1;
        transform: translateY(0);
      }

      .card-body {
        padding: 16px;
        display: flex;
        flex-direction: column;
        flex: 1;
      }
      .category-tag {
        font-size: 0.72rem;
        text-transform: uppercase;
        font-weight: 700;
        color: var(--primary-600);
        letter-spacing: 0.04em;
        margin-bottom: 4px;
      }
      .product-title {
        font-size: 1rem;
        font-weight: 700;
        color: var(--slate-900);
        line-height: 1.35;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin-bottom: 4px;
      }
      .product-tagline {
        font-size: 0.82rem;
        color: var(--slate-500);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin-bottom: 12px;
        line-height: 1.4;
      }

      .rating-row {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 14px;
      }
      .stars {
        display: flex;
        gap: 2px;
      }
      .rating-num {
        font-size: 0.85rem;
        font-weight: 700;
        color: var(--slate-800);
      }
      .review-count {
        font-size: 0.8rem;
        color: var(--slate-400);
      }

      .card-footer {
        margin-top: auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .price-wrap {
        display: flex;
        align-items: baseline;
        gap: 6px;
      }
      .current-price {
        font-family: var(--font-display);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--slate-900);
      }
      .original-price {
        font-size: 0.85rem;
        color: var(--slate-400);
        text-decoration: line-through;
      }

      .btn-add-cart {
        background: var(--slate-900);
        color: #ffffff;
        padding: 8px 14px;
        border-radius: var(--radius-md);
        font-size: 0.85rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: all 0.15s ease;
      }
      .btn-add-cart:hover {
        background: var(--primary-600);
        box-shadow: 0 4px 10px -2px rgba(79, 70, 229, 0.4);
      }
    `,
  ],
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;

  readonly wishlistIds = wishlistViews.itemIds.signal();

  readonly isInWishlist = computed(() => this.wishlistIds().includes(this.product.id));

  addToCart(event: Event): void {
    event.stopPropagation();
    fromProductCard.addedToCart.publish({ product: this.product, quantity: 1 });
  }

  toggleWishlist(event: Event): void {
    event.stopPropagation();
    fromProductCard.wishlistToggled.publish({ product: this.product });
  }

  viewDetails(): void {
    fromProductCard.detailsRequested.publish({ id: this.product.id });
  }
}
