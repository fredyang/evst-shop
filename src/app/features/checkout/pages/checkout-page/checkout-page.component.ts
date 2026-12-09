import { Component, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { checkoutViews } from '../../evst/checkout.state';
import { fromCheckoutPage } from '../../evst/checkout.events';
import { cartViews } from '../../../cart/evst/cart.state';
import { ShippingSpeed } from '../../../../core/models/order.model';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="checkout-page">
      <div class="checkout-container">
        <!-- Breadcrumb & Back -->
        <nav class="checkout-nav">
          <a routerLink="/" class="back-link">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Back to Catalog</span>
          </a>
        </nav>

        @if (cartItems().length === 0) {
          <div class="empty-checkout">
            <h2>Your cart is empty</h2>
            <p>You need items in your cart to proceed with checkout.</p>
            <a routerLink="/" class="btn-return-shop">Browse Products</a>
          </div>
        } @else {
          <div class="checkout-grid">
            <!-- Left: Checkout Stepper & Form -->
            <div class="checkout-main">
              <!-- Progress Stepper -->
              <div class="stepper">
                <div
                  class="step-indicator"
                  [class.active]="currentStep() >= 1"
                  (click)="setStep(1)"
                >
                  <span class="step-num">1</span>
                  <span class="step-title">Shipping</span>
                </div>
                <div class="step-line" [class.active]="currentStep() >= 2"></div>
                <div
                  class="step-indicator"
                  [class.active]="currentStep() >= 2"
                  (click)="setStep(2)"
                >
                  <span class="step-num">2</span>
                  <span class="step-title">Delivery</span>
                </div>
                <div class="step-line" [class.active]="currentStep() >= 3"></div>
                <div
                  class="step-indicator"
                  [class.active]="currentStep() >= 3"
                  (click)="setStep(3)"
                >
                  <span class="step-num">3</span>
                  <span class="step-title">Payment</span>
                </div>
                <div class="step-line" [class.active]="currentStep() >= 4"></div>
                <div
                  class="step-indicator"
                  [class.active]="currentStep() >= 4"
                  (click)="setStep(4)"
                >
                  <span class="step-num">4</span>
                  <span class="step-title">Review</span>
                </div>
              </div>

              <!-- Step 1: Shipping Address -->
              @if (currentStep() === 1) {
                <section class="checkout-card animate-fade">
                  <div class="card-header">
                    <h3>1. Shipping Information</h3>
                    <p>Where should we deliver your order?</p>
                  </div>

                  <div class="form-grid">
                    <div class="form-group full-width">
                      <label for="fullName">Full Name</label>
                      <input
                        id="fullName"
                        type="text"
                        [ngModel]="shippingAddress().fullName"
                        (ngModelChange)="updateAddress('fullName', $event)"
                        placeholder="e.g. Jane Doe"
                      />
                    </div>

                    <div class="form-group full-width">
                      <label for="email">Email Address</label>
                      <input
                        id="email"
                        type="email"
                        [ngModel]="shippingAddress().email"
                        (ngModelChange)="updateAddress('email', $event)"
                        placeholder="e.g. jane@example.com"
                      />
                    </div>

                    <div class="form-group full-width">
                      <label for="street">Street Address</label>
                      <input
                        id="street"
                        type="text"
                        [ngModel]="shippingAddress().street"
                        (ngModelChange)="updateAddress('street', $event)"
                        placeholder="e.g. 742 Evergreen Terrace"
                      />
                    </div>

                    <div class="form-group">
                      <label for="city">City</label>
                      <input
                        id="city"
                        type="text"
                        [ngModel]="shippingAddress().city"
                        (ngModelChange)="updateAddress('city', $event)"
                        placeholder="e.g. Springfield"
                      />
                    </div>

                    <div class="form-group">
                      <label for="state">State / Province</label>
                      <input
                        id="state"
                        type="text"
                        [ngModel]="shippingAddress().state"
                        (ngModelChange)="updateAddress('state', $event)"
                        placeholder="e.g. OR"
                      />
                    </div>

                    <div class="form-group">
                      <label for="zipCode">Postal / Zip Code</label>
                      <input
                        id="zipCode"
                        type="text"
                        [ngModel]="shippingAddress().zipCode"
                        (ngModelChange)="updateAddress('zipCode', $event)"
                        placeholder="e.g. 97477"
                      />
                    </div>

                    <div class="form-group">
                      <label for="country">Country</label>
                      <input
                        id="country"
                        type="text"
                        [ngModel]="shippingAddress().country"
                        (ngModelChange)="updateAddress('country', $event)"
                        placeholder="e.g. United States"
                      />
                    </div>
                  </div>

                  <div class="step-actions">
                    <button class="btn-next" (click)="setStep(2)">Continue to Delivery</button>
                  </div>
                </section>
              }

              <!-- Step 2: Shipping Speed -->
              @if (currentStep() === 2) {
                <section class="checkout-card animate-fade">
                  <div class="card-header">
                    <h3>2. Delivery Options</h3>
                    <p>Choose your preferred shipping speed.</p>
                  </div>

                  <div class="options-list">
                    <div
                      class="speed-option"
                      [class.selected]="shippingSpeed() === 'standard'"
                      (click)="selectSpeed('standard')"
                    >
                      <input type="radio" name="speed" [checked]="shippingSpeed() === 'standard'" />
                      <div class="speed-info">
                        <strong>Standard Shipping (3-5 business days)</strong>
                        <span>{{
                          shippingFee() === 0 ? 'FREE' : '$' + shippingFee().toFixed(2)
                        }}</span>
                      </div>
                    </div>

                    <div
                      class="speed-option"
                      [class.selected]="shippingSpeed() === 'express'"
                      (click)="selectSpeed('express')"
                    >
                      <input type="radio" name="speed" [checked]="shippingSpeed() === 'express'" />
                      <div class="speed-info">
                        <strong>Express Priority (2 business days)</strong>
                        <span>\${{ (shippingFee() + 9.99).toFixed(2) }}</span>
                      </div>
                    </div>

                    <div
                      class="speed-option"
                      [class.selected]="shippingSpeed() === 'overnight'"
                      (click)="selectSpeed('overnight')"
                    >
                      <input
                        type="radio"
                        name="speed"
                        [checked]="shippingSpeed() === 'overnight'"
                      />
                      <div class="speed-info">
                        <strong>Next-Day Overnight Delivery</strong>
                        <span>\${{ (shippingFee() + 18.99).toFixed(2) }}</span>
                      </div>
                    </div>
                  </div>

                  <div class="step-actions dual-actions">
                    <button class="btn-back" (click)="setStep(1)">Back</button>
                    <button class="btn-next" (click)="setStep(3)">Continue to Payment</button>
                  </div>
                </section>
              }

              <!-- Step 3: Payment Details -->
              @if (currentStep() === 3) {
                <section class="checkout-card animate-fade">
                  <div class="card-header">
                    <h3>3. Payment Details</h3>
                    <p>Simulated secure checkout transaction.</p>
                  </div>

                  <div class="form-grid">
                    <div class="form-group full-width">
                      <label for="cardHolder">Cardholder Name</label>
                      <input
                        id="cardHolder"
                        type="text"
                        [ngModel]="payment().cardHolder"
                        (ngModelChange)="updatePayment('cardHolder', $event)"
                        placeholder="Jane Doe"
                      />
                    </div>

                    <div class="form-group full-width">
                      <label for="cardNumber">Card Number</label>
                      <input
                        id="cardNumber"
                        type="text"
                        [ngModel]="payment().cardNumber"
                        (ngModelChange)="updatePayment('cardNumber', $event)"
                        placeholder="4242 •••• •••• 4242"
                      />
                    </div>

                    <div class="form-group">
                      <label for="expiryMonth">Exp Month</label>
                      <input
                        id="expiryMonth"
                        type="text"
                        [ngModel]="payment().expiryMonth"
                        (ngModelChange)="updatePayment('expiryMonth', $event)"
                        placeholder="MM (e.g. 12)"
                      />
                    </div>

                    <div class="form-group">
                      <label for="expiryYear">Exp Year</label>
                      <input
                        id="expiryYear"
                        type="text"
                        [ngModel]="payment().expiryYear"
                        (ngModelChange)="updatePayment('expiryYear', $event)"
                        placeholder="YY (e.g. 28)"
                      />
                    </div>

                    <div class="form-group">
                      <label for="cvv">CVV</label>
                      <input
                        id="cvv"
                        type="text"
                        [ngModel]="payment().cvv"
                        (ngModelChange)="updatePayment('cvv', $event)"
                        placeholder="e.g. 921"
                      />
                    </div>
                  </div>

                  <div class="step-actions dual-actions">
                    <button class="btn-back" (click)="setStep(2)">Back</button>
                    <button class="btn-next" (click)="setStep(4)">Review Order</button>
                  </div>
                </section>
              }

              <!-- Step 4: Final Review & Submit -->
              @if (currentStep() === 4) {
                <section class="checkout-card animate-fade">
                  <div class="card-header">
                    <h3>4. Review & Place Order</h3>
                    <p>Please confirm your details before completing your order.</p>
                  </div>

                  <div class="review-box">
                    <div class="review-summary-row">
                      <strong>Deliver To:</strong>
                      <span
                        >{{ shippingAddress().fullName }} — {{ shippingAddress().street }},
                        {{ shippingAddress().city }}, {{ shippingAddress().state }}
                        {{ shippingAddress().zipCode }}</span
                      >
                      <button class="link-edit" (click)="setStep(1)">Edit</button>
                    </div>

                    <div class="review-summary-row">
                      <strong>Shipping Method:</strong>
                      <span style="text-transform: capitalize;"
                        >{{ shippingSpeed() }} delivery</span
                      >
                      <button class="link-edit" (click)="setStep(2)">Edit</button>
                    </div>

                    <div class="review-summary-row">
                      <strong>Payment Method:</strong>
                      <span>Card ending in {{ payment().cardNumber.slice(-4) }}</span>
                      <button class="link-edit" (click)="setStep(3)">Edit</button>
                    </div>
                  </div>

                  @if (submitError()) {
                    <div class="error-banner">
                      <span>{{ submitError() }}</span>
                    </div>
                  }

                  <div class="step-actions dual-actions">
                    <button class="btn-back" (click)="setStep(3)" [disabled]="isSubmitting()">
                      Back
                    </button>
                    <button
                      class="btn-place-order"
                      (click)="placeOrder()"
                      [disabled]="isSubmitting()"
                    >
                      @if (isSubmitting()) {
                        <div class="spinner-sm"></div>
                        <span>Processing Order...</span>
                      } @else {
                        <span>Place Order • \${{ calculatedTotal().toFixed(2) }}</span>
                      }
                    </button>
                  </div>
                </section>
              }
            </div>

            <!-- Right: Order Summary Sidebar -->
            <aside class="checkout-sidebar">
              <div class="summary-card">
                <h3>Order Summary</h3>
                <div class="summary-items">
                  @for (item of cartItems(); track item.product.id) {
                    <div class="summary-item">
                      <img
                        [src]="item.product.imageUrl"
                        [alt]="item.product.name"
                        class="summary-img"
                      />
                      <div class="summary-item-info">
                        <h5>{{ item.product.name }}</h5>
                        <div class="summary-item-qty">
                          Qty: {{ item.quantity }} × \${{ item.product.price.toFixed(2) }}
                        </div>
                      </div>
                      <span class="summary-item-total"
                        >\${{ (item.product.price * item.quantity).toFixed(2) }}</span
                      >
                    </div>
                  }
                </div>

                <div class="summary-totals">
                  <div class="total-row">
                    <span>Subtotal</span>
                    <span>\${{ subtotal().toFixed(2) }}</span>
                  </div>
                  @if (discount() > 0) {
                    <div class="total-row discount-row">
                      <span>Discount ({{ promo()?.code }})</span>
                      <span>-\${{ discount().toFixed(2) }}</span>
                    </div>
                  }
                  <div class="total-row">
                    <span>Shipping ({{ shippingSpeed() }})</span>
                    <span>{{
                      calculatedShipping() === 0 ? 'FREE' : '$' + calculatedShipping().toFixed(2)
                    }}</span>
                  </div>
                  <div class="total-row">
                    <span>Tax (8%)</span>
                    <span>\${{ tax().toFixed(2) }}</span>
                  </div>
                  <div class="total-row grand-total">
                    <span>Total Due</span>
                    <span>\${{ calculatedTotal().toFixed(2) }}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .checkout-page {
        padding: 32px 24px 64px;
        min-height: 80vh;
      }
      .checkout-container {
        max-width: 1100px;
        margin: 0 auto;
      }

      .checkout-nav {
        margin-bottom: 24px;
      }
      .back-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 0.88rem;
        font-weight: 600;
        color: var(--slate-600);
        transition: color 0.15s;
      }
      .back-link:hover {
        color: var(--primary-600);
      }

      .empty-checkout {
        text-align: center;
        padding: 80px 24px;
        background: #ffffff;
        border-radius: var(--radius-lg);
        border: 1px dashed var(--slate-300);
      }
      .empty-checkout h2 {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--slate-900);
        margin-bottom: 8px;
      }
      .empty-checkout p {
        color: var(--slate-500);
        margin-bottom: 24px;
      }
      .btn-return-shop {
        display: inline-block;
        background: var(--primary-600);
        color: #ffffff;
        font-weight: 600;
        padding: 12px 24px;
        border-radius: var(--radius-md);
      }

      .checkout-grid {
        display: grid;
        grid-template-columns: 1.6fr 1fr;
        gap: 32px;
        align-items: start;
      }

      /* Stepper */
      .stepper {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 24px;
        background: #ffffff;
        padding: 16px 24px;
        border-radius: var(--radius-lg);
        border: 1px solid var(--border-color);
      }
      .step-indicator {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        opacity: 0.5;
        transition: opacity 0.2s;
      }
      .step-indicator.active {
        opacity: 1;
      }
      .step-num {
        width: 28px;
        height: 28px;
        border-radius: 9999px;
        background: var(--slate-200);
        color: var(--slate-700);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 0.85rem;
      }
      .step-indicator.active .step-num {
        background: var(--primary-600);
        color: #ffffff;
      }
      .step-title {
        font-size: 0.85rem;
        font-weight: 700;
        color: var(--slate-800);
      }
      .step-line {
        flex: 1;
        height: 2px;
        background: var(--slate-200);
        margin: 0 12px;
      }
      .step-line.active {
        background: var(--primary-600);
      }

      /* Checkout Card */
      .checkout-card {
        background: #ffffff;
        border-radius: var(--radius-lg);
        border: 1px solid var(--border-color);
        padding: 32px;
        box-shadow: var(--shadow-sm);
      }
      .card-header {
        margin-bottom: 24px;
      }
      .card-header h3 {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--slate-900);
      }
      .card-header p {
        font-size: 0.88rem;
        color: var(--slate-500);
      }

      .form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
      }
      .full-width {
        grid-column: span 2;
      }
      .form-group {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .form-group label {
        font-size: 0.82rem;
        font-weight: 600;
        color: var(--slate-700);
      }
      .form-group input {
        padding: 10px 14px;
        border: 1px solid var(--slate-300);
        border-radius: var(--radius-md);
        font-size: 0.9rem;
        outline: none;
        transition: border-color 0.15s;
      }
      .form-group input:focus {
        border-color: var(--primary-500);
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
      }

      /* Speed options */
      .options-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .speed-option {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 16px;
        border: 1px solid var(--slate-200);
        border-radius: var(--radius-md);
        cursor: pointer;
        transition: all 0.15s;
      }
      .speed-option:hover {
        border-color: var(--slate-300);
        background: var(--slate-50);
      }
      .speed-option.selected {
        border-color: var(--primary-600);
        background: var(--primary-50);
      }
      .speed-info {
        flex: 1;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .speed-info strong {
        font-size: 0.92rem;
        color: var(--slate-800);
      }

      /* Review Box */
      .review-box {
        display: flex;
        flex-direction: column;
        gap: 14px;
        background: var(--slate-50);
        padding: 20px;
        border-radius: var(--radius-md);
        margin-bottom: 24px;
        font-size: 0.88rem;
      }
      .review-summary-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
      }
      .review-summary-row strong {
        color: var(--slate-800);
        min-width: 140px;
      }
      .review-summary-row span {
        flex: 1;
        color: var(--slate-600);
      }
      .link-edit {
        color: var(--primary-600);
        font-weight: 600;
        font-size: 0.82rem;
      }

      .error-banner {
        background: #fef2f2;
        border-left: 4px solid var(--danger-500);
        padding: 12px 16px;
        border-radius: var(--radius-sm);
        color: #b91c1c;
        font-size: 0.88rem;
        margin-bottom: 16px;
      }

      .step-actions {
        margin-top: 24px;
        display: flex;
        justify-content: flex-end;
      }
      .dual-actions {
        justify-content: space-between;
      }
      .btn-next,
      .btn-place-order {
        background: var(--primary-600);
        color: #ffffff;
        padding: 12px 28px;
        border-radius: var(--radius-md);
        font-weight: 700;
        font-size: 0.95rem;
        box-shadow: 0 4px 10px -2px rgba(79, 70, 229, 0.4);
        transition: all 0.15s;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .btn-next:hover,
      .btn-place-order:hover:not(:disabled) {
        background: var(--primary-700);
      }
      .btn-place-order:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .btn-back {
        background: var(--slate-100);
        color: var(--slate-700);
        padding: 12px 24px;
        border-radius: var(--radius-md);
        font-weight: 600;
      }
      .spinner-sm {
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255, 255, 255, 0.4);
        border-top-color: #ffffff;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      /* Sidebar Summary */
      .summary-card {
        background: #ffffff;
        border-radius: var(--radius-lg);
        border: 1px solid var(--border-color);
        padding: 24px;
        box-shadow: var(--shadow-sm);
      }
      .summary-card h3 {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--slate-900);
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--border-color);
      }
      .summary-items {
        display: flex;
        flex-direction: column;
        gap: 12px;
        max-height: 300px;
        overflow-y: auto;
        margin-bottom: 16px;
        padding-right: 4px;
      }
      .summary-item {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 0.85rem;
      }
      .summary-img {
        width: 48px;
        height: 48px;
        object-fit: cover;
        border-radius: var(--radius-sm);
      }
      .summary-item-info {
        flex: 1;
      }
      .summary-item-info h5 {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--slate-800);
        line-height: 1.3;
      }
      .summary-item-qty {
        font-size: 0.78rem;
        color: var(--slate-500);
      }
      .summary-item-total {
        font-weight: 700;
        color: var(--slate-900);
      }

      .summary-totals {
        border-top: 1px solid var(--border-color);
        padding-top: 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 0.88rem;
        color: var(--slate-600);
      }
      .total-row {
        display: flex;
        justify-content: space-between;
      }
      .discount-row {
        color: var(--success-600);
        font-weight: 600;
      }
      .grand-total {
        border-top: 1px solid var(--slate-200);
        padding-top: 12px;
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--slate-900);
      }

      @media (max-width: 840px) {
        .checkout-grid {
          grid-template-columns: 1fr;
        }
        .form-grid {
          grid-template-columns: 1fr;
        }
        .full-width {
          grid-column: span 1;
        }
      }
    `,
  ],
})
export class CheckoutPageComponent implements OnInit {
  readonly currentStep = checkoutViews.currentStep.signal();
  readonly shippingAddress = checkoutViews.shippingAddress.signal();
  readonly shippingSpeed = checkoutViews.shippingSpeed.signal();
  readonly payment = checkoutViews.payment.signal();
  readonly isSubmitting = checkoutViews.isSubmitting.signal();
  readonly submitError = checkoutViews.submitError.signal();

  readonly cartItems = cartViews.items.signal();
  readonly subtotal = cartViews.subtotal.signal();
  readonly discount = cartViews.discountAmount.signal();
  readonly shippingFee = cartViews.shippingFee.signal();
  readonly tax = cartViews.taxAmount.signal();
  readonly promo = cartViews.promo.signal();

  readonly calculatedShipping = computed(() => {
    let fee = this.shippingFee();
    if (this.shippingSpeed() === 'express') fee += 9.99;
    if (this.shippingSpeed() === 'overnight') fee += 18.99;
    return fee;
  });

  readonly calculatedTotal = computed(() => {
    return Number(
      Math.max(
        0,
        this.subtotal() - this.discount() + this.calculatedShipping() + this.tax(),
      ).toFixed(2),
    );
  });

  ngOnInit(): void {
    fromCheckoutPage.entered.publish();
  }

  setStep(step: number): void {
    fromCheckoutPage.stepSelected.publish({ step });
  }

  updateAddress(field: string, value: string): void {
    fromCheckoutPage.shippingInfoUpdated.publish({
      address: { [field]: value },
    });
  }

  selectSpeed(speed: ShippingSpeed): void {
    fromCheckoutPage.shippingSpeedSelected.publish({ speed });
  }

  updatePayment(field: string, value: string): void {
    fromCheckoutPage.paymentDetailsUpdated.publish({
      payment: { [field]: value },
    });
  }

  placeOrder(): void {
    fromCheckoutPage.orderSubmitted.publish();
  }
}
