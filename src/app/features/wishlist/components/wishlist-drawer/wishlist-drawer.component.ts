import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { wishlistViews } from '../../evst/wishlist.state';
import { fromWishlistDrawer } from '../../evst/wishlist.events';
import { uiViews } from '../../../ui/evst/ui.state';
import { fromDrawer } from '../../../ui/evst/ui.events';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-wishlist-drawer',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (isOpen()) {
      <div class="drawer-overlay animate-fade" (click)="closeDrawer()">
        <aside
          class="drawer-panel animate-slide-right"
          (click)="$event.stopPropagation()"
          aria-label="Saved Wishlist"
        >
          <div class="drawer-header">
            <div class="title-wrap">
              <h3>Saved Wishlist</h3>
              <span class="count-pill"
                >{{ items().length }} {{ items().length === 1 ? 'item' : 'items' }}</span
              >
            </div>
            <button class="close-btn" (click)="closeDrawer()" aria-label="Close wishlist">
              &times;
            </button>
          </div>

          @if (items().length === 0) {
            <div class="empty-state">
              <div class="empty-icon">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                  />
                </svg>
              </div>
              <h4>No items saved yet</h4>
              <p>Click the heart icon on any product to save your favorites for later.</p>
              <button class="btn-shop-now" (click)="closeDrawer()">Browse Catalog</button>
            </div>
          } @else {
            <div class="items-list">
              @for (product of items(); track product.id) {
                <div class="wishlist-item">
                  <img [src]="product.imageUrl" [alt]="product.name" class="item-img" />
                  <div class="item-info">
                    <div class="item-top">
                      <span class="item-cat">{{ product.category }}</span>
                      <button
                        class="remove-btn"
                        (click)="removeItem(product.id)"
                        title="Remove from wishlist"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                        >
                          <polyline points="3 6 5 6 21 6" />
                          <path
                            d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                          />
                        </svg>
                      </button>
                    </div>
                    <h5 class="item-name">{{ product.name }}</h5>
                    <span class="item-price">\${{ product.price.toFixed(2) }}</span>
                    <button class="btn-move-cart" (click)="moveToCart(product)">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                      </svg>
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </div>
              }
            </div>

            <div class="drawer-footer">
              <button class="btn-clear" (click)="clearWishlist()">Clear All Wishlist</button>
            </div>
          }
        </aside>
      </div>
    }
  `,
  styles: [
    `
      .drawer-overlay {
        position: fixed;
        inset: 0;
        z-index: 2000;
        background: rgba(15, 23, 42, 0.6);
        backdrop-filter: blur(4px);
        display: flex;
        justify-content: flex-end;
      }
      .drawer-panel {
        width: 100%;
        max-width: 440px;
        height: 100%;
        background: #ffffff;
        box-shadow: var(--shadow-xl);
        display: flex;
        flex-direction: column;
      }
      .drawer-header {
        padding: 20px 24px;
        border-bottom: 1px solid var(--border-color);
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .title-wrap {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .title-wrap h3 {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--slate-900);
      }
      .count-pill {
        background: var(--slate-100);
        color: var(--slate-600);
        font-size: 0.75rem;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 9999px;
      }
      .close-btn {
        font-size: 1.8rem;
        line-height: 1;
        color: var(--slate-400);
        padding: 4px;
        transition: color 0.15s;
      }
      .close-btn:hover {
        color: var(--slate-800);
      }

      .empty-state {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 40px 24px;
        text-align: center;
      }
      .empty-icon {
        color: var(--slate-300);
        margin-bottom: 16px;
      }
      .empty-state h4 {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--slate-800);
        margin-bottom: 8px;
      }
      .empty-state p {
        font-size: 0.9rem;
        color: var(--slate-500);
        max-width: 260px;
        margin-bottom: 24px;
      }
      .btn-shop-now {
        background: var(--primary-600);
        color: #ffffff;
        font-weight: 600;
        padding: 12px 28px;
        border-radius: var(--radius-md);
        transition: background 0.15s;
      }
      .btn-shop-now:hover {
        background: var(--primary-700);
      }

      .items-list {
        flex: 1;
        overflow-y: auto;
        padding: 16px 24px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .wishlist-item {
        display: flex;
        gap: 14px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--slate-100);
      }
      .item-img {
        width: 76px;
        height: 76px;
        object-fit: cover;
        border-radius: var(--radius-sm);
        background: var(--slate-100);
        flex-shrink: 0;
      }
      .item-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .item-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .item-cat {
        font-size: 0.72rem;
        text-transform: uppercase;
        font-weight: 700;
        color: var(--slate-400);
        letter-spacing: 0.04em;
      }
      .remove-btn {
        color: var(--slate-400);
        padding: 2px;
        transition: color 0.15s;
      }
      .remove-btn:hover {
        color: var(--danger-500);
      }
      .item-name {
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--slate-800);
        line-height: 1.3;
      }
      .item-price {
        font-weight: 700;
        color: var(--slate-900);
        font-size: 0.95rem;
      }
      .btn-move-cart {
        margin-top: 6px;
        align-self: flex-start;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        background: var(--primary-50);
        color: var(--primary-700);
        border-radius: var(--radius-sm);
        font-size: 0.82rem;
        font-weight: 600;
        transition: all 0.15s;
      }
      .btn-move-cart:hover {
        background: var(--primary-600);
        color: #ffffff;
      }

      .drawer-footer {
        border-top: 1px solid var(--border-color);
        padding: 16px 24px;
        background: var(--slate-50);
      }
      .btn-clear {
        width: 100%;
        padding: 8px;
        font-size: 0.82rem;
        color: var(--slate-500);
        font-weight: 600;
        transition: color 0.15s;
      }
      .btn-clear:hover {
        color: var(--danger-500);
      }
    `,
  ],
})
export class WishlistDrawerComponent {
  readonly isOpen = uiViews.isWishlistDrawerOpen.signal();
  readonly items = wishlistViews.items.signal();

  closeDrawer(): void {
    fromDrawer.closeWishlist.publish();
  }

  removeItem(productId: string): void {
    fromWishlistDrawer.itemRemoved.publish({ productId });
  }

  moveToCart(product: Product): void {
    fromWishlistDrawer.itemMovedToCart.publish({ product, quantity: 1 });
  }

  clearWishlist(): void {
    fromWishlistDrawer.cleared.publish();
  }
}
