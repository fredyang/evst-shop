import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { cartViews } from '../../evst/cart.state';
import { fromCartDrawer } from '../../evst/cart.events';
import { uiViews } from '../../../ui/evst/ui.state';
import { fromDrawer } from '../../../ui/evst/ui.events';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (isOpen()) {
      <div class="drawer-overlay animate-fade" (click)="closeDrawer()">
        <aside
          class="drawer-panel animate-slide-right"
          (click)="$event.stopPropagation()"
          aria-label="Shopping Cart"
        >
          <!-- Header -->
          <div class="drawer-header">
            <div class="title-wrap">
              <h3>Shopping Cart</h3>
              <span class="count-pill"
                >{{ itemCount() }} {{ itemCount() === 1 ? 'item' : 'items' }}</span
              >
            </div>
            <button class="close-btn" (click)="closeDrawer()" aria-label="Close cart">
              &times;
            </button>
          </div>

          <!-- Free Shipping Progress Indicator -->
          <div class="shipping-bar-box">
            @if (amountUntilFreeShipping() === 0) {
              <div class="shipping-msg qualified">
                <span class="icon">🎉</span>
                <span>You've earned <strong>FREE standard shipping!</strong></span>
              </div>
            } @else {
              <div class="shipping-msg">
                <span
                  >Add <strong>\${{ amountUntilFreeShipping().toFixed(2) }}</strong> more to unlock
                  <strong>FREE Shipping</strong></span
                >
              </div>
            }
            <div class="progress-track">
              <div class="progress-fill" [style.width.%]="shippingProgress()"></div>
            </div>
          </div>

          <!-- Cart Items or Empty State -->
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
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              <h4>Your cart is empty</h4>
              <p>Explore our curated catalog and add something special to your collection.</p>
              <button class="btn-shop-now" (click)="closeDrawer()">Start Shopping</button>
            </div>
          } @else {
            <div class="items-list">
              @for (item of items(); track item.product.id) {
                <div class="cart-item">
                  <img [src]="item.product.imageUrl" [alt]="item.product.name" class="item-img" />
                  <div class="item-info">
                    <div class="item-top">
                      <span class="item-cat">{{ item.product.category }}</span>
                      <button
                        class="remove-btn"
                        (click)="removeItem(item.product.id)"
                        title="Remove item"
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
                    <h5 class="item-name">{{ item.product.name }}</h5>
                    <div class="item-bottom">
                      <span class="item-price">\${{ item.product.price.toFixed(2) }}</span>
                      <div class="qty-stepper">
                        <button (click)="decrement(item.product.id)" aria-label="Decrease quantity">
                          -
                        </button>
                        <span class="qty-val">{{ item.quantity }}</span>
                        <button (click)="increment(item.product.id)" aria-label="Increase quantity">
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              }
            </div>

            <!-- Drawer Footer / Summary -->
            <div class="drawer-footer">
              <!-- Promo code input -->
              <div class="promo-section">
                @if (promo()) {
                  <div class="active-promo">
                    <div class="promo-tag">
                      <span class="tag-icon">🏷️</span>
                      <strong>{{ promo()?.code }}</strong>
                      <span class="tag-desc">({{ promo()?.description }})</span>
                    </div>
                    <button
                      class="remove-promo-btn"
                      (click)="removePromo()"
                      title="Remove promo code"
                    >
                      &times;
                    </button>
                  </div>
                } @else {
                  <div class="promo-input-group">
                    <input
                      type="text"
                      placeholder="Enter promo code (e.g. SAVE20)"
                      [(ngModel)]="enteredPromo"
                      (keyup.enter)="applyPromo()"
                    />
                    <button (click)="applyPromo()" [disabled]="!enteredPromo.trim()">Apply</button>
                  </div>
                  @if (promoError()) {
                    <p class="promo-error">{{ promoError() }}</p>
                  }
                }
              </div>

              <!-- Cost breakdown -->
              <div class="cost-breakdown">
                <div class="cost-row">
                  <span>Subtotal</span>
                  <span>\${{ subtotal().toFixed(2) }}</span>
                </div>
                @if (discount() > 0) {
                  <div class="cost-row discount-row">
                    <span>Discount</span>
                    <span>-\${{ discount().toFixed(2) }}</span>
                  </div>
                }
                <div class="cost-row">
                  <span>Shipping</span>
                  <span>{{ shipping() === 0 ? 'FREE' : '$' + shipping().toFixed(2) }}</span>
                </div>
                <div class="cost-row">
                  <span>Estimated Tax (8%)</span>
                  <span>\${{ tax().toFixed(2) }}</span>
                </div>
                <div class="cost-row grand-total-row">
                  <span>Total</span>
                  <span>\${{ total().toFixed(2) }}</span>
                </div>
              </div>

              <!-- Actions -->
              <div class="checkout-actions">
                <button class="btn-checkout" (click)="goToCheckout()">
                  <span>Proceed to Checkout</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
                <button class="btn-clear" (click)="clearCart()">Clear Cart</button>
              </div>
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

      .shipping-bar-box {
        background: var(--slate-50);
        border-bottom: 1px solid var(--border-color);
        padding: 12px 24px;
      }
      .shipping-msg {
        font-size: 0.82rem;
        color: var(--slate-600);
        margin-bottom: 8px;
      }
      .shipping-msg.qualified {
        color: var(--success-600);
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .progress-track {
        height: 6px;
        background: var(--slate-200);
        border-radius: 9999px;
        overflow: hidden;
      }
      .progress-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--primary-500) 0%, var(--accent-500) 100%);
        transition: width 0.3s ease;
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
      .cart-item {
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
        justify-content: space-between;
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
        margin: 2px 0 6px;
        line-height: 1.3;
      }
      .item-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .item-price {
        font-weight: 700;
        color: var(--slate-900);
        font-size: 0.95rem;
      }
      .qty-stepper {
        display: flex;
        align-items: center;
        border: 1px solid var(--slate-200);
        border-radius: var(--radius-sm);
        overflow: hidden;
        background: var(--slate-50);
      }
      .qty-stepper button {
        padding: 4px 10px;
        font-weight: 700;
        color: var(--slate-600);
        font-size: 0.9rem;
        transition: background 0.15s;
      }
      .qty-stepper button:hover {
        background: var(--slate-200);
        color: var(--slate-900);
      }
      .qty-val {
        padding: 2px 8px;
        font-size: 0.85rem;
        font-weight: 700;
        color: var(--slate-800);
        min-width: 24px;
        text-align: center;
      }

      .drawer-footer {
        border-top: 1px solid var(--border-color);
        padding: 20px 24px;
        background: var(--slate-50);
      }

      .promo-section {
        margin-bottom: 16px;
      }
      .promo-input-group {
        display: flex;
        gap: 8px;
      }
      .promo-input-group input {
        flex: 1;
        padding: 8px 12px;
        border: 1px solid var(--slate-300);
        border-radius: var(--radius-sm);
        font-size: 0.85rem;
        text-transform: uppercase;
      }
      .promo-input-group button {
        background: var(--slate-800);
        color: #ffffff;
        padding: 0 16px;
        border-radius: var(--radius-sm);
        font-weight: 600;
        font-size: 0.85rem;
        transition: background 0.15s;
      }
      .promo-input-group button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .promo-error {
        color: var(--danger-500);
        font-size: 0.78rem;
        margin-top: 6px;
      }
      .active-promo {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: var(--primary-50);
        border: 1px dashed var(--primary-500);
        padding: 8px 12px;
        border-radius: var(--radius-sm);
      }
      .promo-tag {
        font-size: 0.82rem;
        color: var(--primary-700);
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .remove-promo-btn {
        font-size: 1.3rem;
        color: var(--primary-700);
        line-height: 1;
      }

      .cost-breakdown {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 16px;
        font-size: 0.88rem;
        color: var(--slate-600);
      }
      .cost-row {
        display: flex;
        justify-content: space-between;
      }
      .discount-row {
        color: var(--success-600);
        font-weight: 600;
      }
      .grand-total-row {
        border-top: 1px solid var(--slate-200);
        padding-top: 10px;
        font-size: 1.1rem;
        font-weight: 800;
        color: var(--slate-900);
      }

      .checkout-actions {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .btn-checkout {
        width: 100%;
        background: var(--primary-600);
        color: #ffffff;
        padding: 14px;
        border-radius: var(--radius-md);
        font-weight: 700;
        font-size: 0.95rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        box-shadow: 0 4px 12px -2px rgba(79, 70, 229, 0.4);
        transition: all 0.15s ease;
      }
      .btn-checkout:hover {
        background: var(--primary-700);
        transform: translateY(-1px);
      }
      .btn-clear {
        width: 100%;
        padding: 8px;
        font-size: 0.8rem;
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
export class CartDrawerComponent {
  readonly isOpen = uiViews.isCartDrawerOpen.signal();
  readonly items = cartViews.items.signal();
  readonly itemCount = cartViews.itemCount.signal();
  readonly subtotal = cartViews.subtotal.signal();
  readonly discount = cartViews.discountAmount.signal();
  readonly shipping = cartViews.shippingFee.signal();
  readonly tax = cartViews.taxAmount.signal();
  readonly total = cartViews.grandTotal.signal();
  readonly promo = cartViews.promo.signal();
  readonly promoError = cartViews.promoError.signal();
  readonly shippingProgress = cartViews.freeShippingProgress.signal();
  readonly amountUntilFreeShipping = cartViews.amountUntilFreeShipping.signal();

  enteredPromo = '';

  constructor(private router: Router) {}

  closeDrawer(): void {
    fromDrawer.closeCart.publish();
  }

  increment(productId: string): void {
    fromCartDrawer.incrementQuantity.publish({ productId });
  }

  decrement(productId: string): void {
    fromCartDrawer.decrementQuantity.publish({ productId });
  }

  removeItem(productId: string): void {
    fromCartDrawer.removeItem.publish({ productId });
  }

  clearCart(): void {
    fromCartDrawer.clearCart.publish();
  }

  applyPromo(): void {
    if (this.enteredPromo.trim()) {
      fromCartDrawer.applyPromoCode.publish({ code: this.enteredPromo });
      this.enteredPromo = '';
    }
  }

  removePromo(): void {
    fromCartDrawer.removePromoCode.publish();
  }

  goToCheckout(): void {
    this.closeDrawer();
    this.router.navigate(['/checkout']);
  }
}
