import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { productsViews } from '../../evst/products.state';
import { fromProductDetailsModal } from '../../evst/product-interaction.events';
import { wishlistViews } from '../../../wishlist/evst/wishlist.state';

@Component({
  selector: 'app-product-detail-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (product(); as prod) {
      <div class="modal-backdrop animate-fade" (click)="closeModal()">
        <div class="modal-dialog animate-slide-down" (click)="$event.stopPropagation()">
          <button class="modal-close-btn" (click)="closeModal()" aria-label="Close modal">
            &times;
          </button>

          <div class="modal-grid">
            <!-- Left: Product Image & Badges -->
            <div class="modal-media">
              <img [src]="prod.imageUrl" [alt]="prod.name" class="main-image" />
              <div class="media-badges">
                @if (prod.isBestSeller) {
                  <span class="badge badge-bestseller">Best Seller</span>
                }
                @if (prod.isNew) {
                  <span class="badge badge-new">New</span>
                }
              </div>
            </div>

            <!-- Right: Details, Specs, Reviews, and Actions -->
            <div class="modal-details">
              <span class="category-crumb">{{ prod.category }}</span>
              <h2 class="detail-title">{{ prod.name }}</h2>
              <p class="detail-tagline">{{ prod.tagline }}</p>

              <!-- Rating & Reviews Count -->
              <div class="rating-bar">
                <div class="stars">
                  @for (s of [1, 2, 3, 4, 5]; track s) {
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B">
                      <polygon
                        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                      />
                    </svg>
                  }
                </div>
                <span class="rating-val">{{ prod.rating }}</span>
                <span class="dot">•</span>
                <span class="reviews-count">{{ prod.reviewCount }} verified ratings</span>
                <span class="dot">•</span>
                <span class="stock-badge" [class.in-stock]="prod.stock > 0">
                  {{ prod.stock > 0 ? 'In Stock (' + prod.stock + ' available)' : 'Out of stock' }}
                </span>
              </div>

              <!-- Price Box -->
              <div class="price-banner">
                <span class="current-price">\${{ prod.price.toFixed(2) }}</span>
                @if (prod.originalPrice) {
                  <span class="original-price">\${{ prod.originalPrice.toFixed(2) }}</span>
                  <span class="discount-pill">
                    Save
                    {{
                      Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100)
                    }}%
                  </span>
                }
              </div>

              <!-- Description -->
              <p class="description-text">{{ prod.description }}</p>

              <!-- Key Features -->
              <div class="features-box">
                <h4>Product Highlights</h4>
                <ul>
                  @for (feat of prod.features; track feat) {
                    <li>
                      <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="9" fill="#10B981" fill-opacity="0.15" />
                        <path
                          d="M6 10L9 13L14 7"
                          stroke="#059669"
                          stroke-width="2"
                          stroke-linecap="round"
                        />
                      </svg>
                      <span>{{ feat }}</span>
                    </li>
                  }
                </ul>
              </div>

              <!-- Customer Reviews Preview -->
              @if (prod.reviews.length > 0) {
                <div class="reviews-preview-box">
                  <h4>Recent Verified Feedback</h4>
                  @for (review of prod.reviews; track review.id) {
                    <div class="review-card">
                      <div class="review-header">
                        <strong>{{ review.author }}</strong>
                        <span class="review-date">{{ review.date }}</span>
                      </div>
                      <p class="review-comment">"{{ review.comment }}"</p>
                    </div>
                  }
                </div>
              }

              <!-- Purchase Controls -->
              <div class="action-footer">
                <div class="quantity-controller">
                  <button
                    (click)="decreaseQty()"
                    [disabled]="qty() <= 1"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span class="qty-display">{{ qty() }}</span>
                  <button
                    (click)="increaseQty()"
                    [disabled]="qty() >= prod.stock"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button class="btn-add-primary" (click)="addToCart(prod)">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                  >
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  <span>Add to Cart • \${{ (prod.price * qty()).toFixed(2) }}</span>
                </button>

                <button
                  class="btn-wishlist-toggle"
                  [class.active]="isInWishlist()"
                  (click)="toggleWishlist(prod)"
                  title="Save to wishlist"
                >
                  <svg
                    width="20"
                    height="20"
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
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 3000;
        background: rgba(15, 23, 42, 0.7);
        backdrop-filter: blur(6px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        overflow-y: auto;
      }
      .modal-dialog {
        position: relative;
        width: 100%;
        max-width: 900px;
        max-height: 90vh;
        overflow-y: auto;
        background: #ffffff;
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-xl);
      }
      .modal-close-btn {
        position: absolute;
        top: 16px;
        right: 16px;
        z-index: 10;
        width: 36px;
        height: 36px;
        border-radius: 9999px;
        background: var(--slate-100);
        color: var(--slate-600);
        font-size: 1.5rem;
        line-height: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.15s;
      }
      .modal-close-btn:hover {
        background: var(--slate-200);
        color: var(--slate-900);
      }

      .modal-grid {
        display: grid;
        grid-template-columns: 1fr 1.2fr;
      }

      .modal-media {
        position: relative;
        background: var(--slate-100);
        min-height: 380px;
      }
      .main-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .media-badges {
        position: absolute;
        top: 16px;
        left: 16px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .badge {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 9999px;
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

      .modal-details {
        padding: 32px;
        display: flex;
        flex-direction: column;
      }
      .category-crumb {
        font-size: 0.75rem;
        text-transform: uppercase;
        font-weight: 700;
        color: var(--primary-600);
        letter-spacing: 0.05em;
        margin-bottom: 4px;
      }
      .detail-title {
        font-size: 1.45rem;
        font-weight: 800;
        color: var(--slate-900);
        line-height: 1.25;
        margin-bottom: 6px;
      }
      .detail-tagline {
        font-size: 0.92rem;
        color: var(--slate-500);
        margin-bottom: 14px;
      }

      .rating-bar {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 16px;
        font-size: 0.85rem;
        flex-wrap: wrap;
      }
      .stars {
        display: flex;
        gap: 2px;
      }
      .rating-val {
        font-weight: 700;
        color: var(--slate-800);
      }
      .dot {
        color: var(--slate-300);
      }
      .reviews-count {
        color: var(--slate-500);
      }
      .stock-badge {
        font-size: 0.75rem;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 9999px;
        background: var(--slate-100);
        color: var(--slate-500);
      }
      .stock-badge.in-stock {
        background: #ecfdf5;
        color: var(--success-600);
      }

      .price-banner {
        display: flex;
        align-items: baseline;
        gap: 12px;
        margin-bottom: 16px;
      }
      .current-price {
        font-family: var(--font-display);
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--slate-900);
      }
      .original-price {
        font-size: 1rem;
        color: var(--slate-400);
        text-decoration: line-through;
      }
      .discount-pill {
        background: #fee2e2;
        color: #b91c1c;
        font-size: 0.75rem;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 9999px;
      }

      .description-text {
        font-size: 0.92rem;
        color: var(--slate-600);
        line-height: 1.6;
        margin-bottom: 20px;
      }

      .features-box {
        margin-bottom: 20px;
      }
      .features-box h4 {
        font-size: 0.88rem;
        font-weight: 700;
        color: var(--slate-900);
        margin-bottom: 8px;
      }
      .features-box ul {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .features-box li {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.85rem;
        color: var(--slate-700);
      }

      .reviews-preview-box {
        margin-bottom: 24px;
        background: var(--slate-50);
        padding: 12px 16px;
        border-radius: var(--radius-md);
      }
      .reviews-preview-box h4 {
        font-size: 0.85rem;
        font-weight: 700;
        color: var(--slate-800);
        margin-bottom: 8px;
      }
      .review-card {
        font-size: 0.82rem;
        padding: 6px 0;
        border-bottom: 1px solid var(--slate-200);
      }
      .review-card:last-child {
        border-bottom: none;
      }
      .review-header {
        display: flex;
        justify-content: space-between;
        color: var(--slate-700);
        margin-bottom: 2px;
      }
      .review-date {
        color: var(--slate-400);
        font-size: 0.75rem;
      }
      .review-comment {
        color: var(--slate-600);
        font-style: italic;
      }

      .action-footer {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: auto;
        padding-top: 16px;
        border-top: 1px solid var(--slate-200);
      }
      .quantity-controller {
        display: flex;
        align-items: center;
        border: 1px solid var(--slate-300);
        border-radius: var(--radius-md);
        overflow: hidden;
        background: var(--slate-50);
      }
      .quantity-controller button {
        padding: 10px 14px;
        font-weight: 700;
        color: var(--slate-600);
        transition: background 0.15s;
      }
      .quantity-controller button:hover:not(:disabled) {
        background: var(--slate-200);
      }
      .qty-display {
        padding: 0 10px;
        font-weight: 700;
        font-size: 0.95rem;
        color: var(--slate-900);
      }

      .btn-add-primary {
        flex: 1;
        background: var(--primary-600);
        color: #ffffff;
        padding: 12px 20px;
        border-radius: var(--radius-md);
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        box-shadow: 0 4px 12px -2px rgba(79, 70, 229, 0.4);
        transition: all 0.15s;
      }
      .btn-add-primary:hover {
        background: var(--primary-700);
        transform: translateY(-1px);
      }

      .btn-wishlist-toggle {
        width: 44px;
        height: 44px;
        border-radius: var(--radius-md);
        border: 1px solid var(--slate-300);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--slate-600);
        transition: all 0.15s;
      }
      .btn-wishlist-toggle:hover {
        border-color: #ec4899;
        color: #ec4899;
      }
      .btn-wishlist-toggle.active {
        background: #fdf2f8;
        border-color: #ec4899;
        color: #ec4899;
      }

      @media (max-width: 768px) {
        .modal-grid {
          grid-template-columns: 1fr;
        }
        .modal-media {
          height: 260px;
        }
        .modal-details {
          padding: 20px;
        }
      }
    `,
  ],
})
export class ProductDetailModalComponent {
  readonly product = productsViews.selectedProduct.signal();
  readonly wishlistIds = wishlistViews.itemIds.signal();
  readonly Math = Math;

  qty = signal(1);

  readonly isInWishlist = computed(() => {
    const prod = this.product();
    return prod ? this.wishlistIds().includes(prod.id) : false;
  });

  closeModal(): void {
    fromProductDetailsModal.dismissed.publish();
    this.qty.set(1);
  }

  increaseQty(): void {
    this.qty.update((q) => q + 1);
  }

  decreaseQty(): void {
    if (this.qty() > 1) {
      this.qty.update((q) => q - 1);
    }
  }

  addToCart(prod: any): void {
    fromProductDetailsModal.addedToCart.publish({ product: prod, quantity: this.qty() });
    this.closeModal();
  }

  toggleWishlist(prod: any): void {
    fromProductDetailsModal.wishlistToggled.publish({ product: prod });
  }
}
