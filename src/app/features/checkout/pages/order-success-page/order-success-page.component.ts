import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { checkoutViews } from '../../evst/checkout.state';
import { fromOrderSuccessPage } from '../../evst/checkout.events';

@Component({
  selector: 'app-order-success-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <main class="success-page">
      <div class="success-container animate-fade">
        <!-- Success Icon & Title -->
        <div class="success-card">
          <div class="check-circle animate-scale">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <span class="conf-badge">Order Confirmed</span>
          <h1>Thank You for Your Order!</h1>
          <p class="conf-sub">
            We have received your order and sent a confirmation email with tracking updates.
          </p>

          @if (order(); as ord) {
            <!-- Order Details Overview Banner -->
            <div class="order-meta-box">
              <div class="meta-item">
                <span class="meta-label">Order Number</span>
                <strong class="meta-value">{{ ord.id }}</strong>
              </div>
              <div class="meta-divider"></div>
              <div class="meta-item">
                <span class="meta-label">Estimated Delivery</span>
                <strong class="meta-value">{{ ord.estimatedDelivery }}</strong>
              </div>
              <div class="meta-divider"></div>
              <div class="meta-item">
                <span class="meta-label">Shipping Method</span>
                <strong class="meta-value" style="text-transform: capitalize;">{{
                  ord.shippingSpeed
                }}</strong>
              </div>
              <div class="meta-divider"></div>
              <div class="meta-item">
                <span class="meta-label">Payment Status</span>
                <strong class="meta-value status-paid">Paid & Verified</strong>
              </div>
            </div>

            <!-- Receipt Breakdown -->
            <div class="receipt-section">
              <h3>Itemized Receipt</h3>
              <div class="items-list">
                @for (item of ord.items; track item.product.id) {
                  <div class="receipt-item">
                    <img
                      [src]="item.product.imageUrl"
                      [alt]="item.product.name"
                      class="receipt-img"
                    />
                    <div class="receipt-item-details">
                      <h4>{{ item.product.name }}</h4>
                      <p>{{ item.product.tagline }}</p>
                      <span class="qty-badge">Qty: {{ item.quantity }}</span>
                    </div>
                    <span class="item-total"
                      >\${{ (item.product.price * item.quantity).toFixed(2) }}</span
                    >
                  </div>
                }
              </div>

              <!-- Price Breakdown -->
              <div class="totals-breakdown">
                <div class="row">
                  <span>Subtotal</span>
                  <span>\${{ ord.subtotal.toFixed(2) }}</span>
                </div>
                @if (ord.discount > 0) {
                  <div class="row discount">
                    <span>Discount</span>
                    <span>-\${{ ord.discount.toFixed(2) }}</span>
                  </div>
                }
                <div class="row">
                  <span>Shipping</span>
                  <span>{{
                    ord.shippingFee === 0 ? 'FREE' : '$' + ord.shippingFee.toFixed(2)
                  }}</span>
                </div>
                <div class="row">
                  <span>Sales Tax</span>
                  <span>\${{ ord.tax.toFixed(2) }}</span>
                </div>
                <div class="row total-row">
                  <span>Total Paid</span>
                  <span>\${{ ord.total.toFixed(2) }}</span>
                </div>
              </div>
            </div>

            <!-- Delivery Address -->
            <div class="address-preview">
              <h4>Shipping Destination</h4>
              <p>
                <strong>{{ ord.shippingAddress.fullName }}</strong
                ><br />
                {{ ord.shippingAddress.street }}<br />
                {{ ord.shippingAddress.city }}, {{ ord.shippingAddress.state }}
                {{ ord.shippingAddress.zipCode }}<br />
                {{ ord.shippingAddress.country }}
              </p>
            </div>
          }

          <div class="actions">
            <a routerLink="/" class="btn-continue">
              <span>Continue Shopping</span>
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
            </a>
          </div>
        </div>
      </div>
    </main>
  `,
  styles: [
    `
      .success-page {
        padding: 48px 24px 80px;
        min-height: 80vh;
      }
      .success-container {
        max-width: 760px;
        margin: 0 auto;
      }
      .success-card {
        background: #ffffff;
        border-radius: var(--radius-xl);
        border: 1px solid var(--border-color);
        box-shadow: var(--shadow-md);
        padding: 48px;
        text-align: center;
      }

      .check-circle {
        width: 72px;
        height: 72px;
        border-radius: 9999px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 20px;
        box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.4);
      }
      .conf-badge {
        display: inline-block;
        font-size: 0.8rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--success-600);
        background: #ecfdf5;
        padding: 4px 12px;
        border-radius: 9999px;
        margin-bottom: 12px;
      }
      h1 {
        font-family: var(--font-display);
        font-size: 2rem;
        font-weight: 800;
        color: var(--slate-900);
        margin-bottom: 10px;
      }
      .conf-sub {
        color: var(--slate-500);
        font-size: 0.95rem;
        margin-bottom: 32px;
      }

      .order-meta-box {
        background: var(--slate-50);
        border: 1px solid var(--slate-200);
        border-radius: var(--radius-lg);
        padding: 20px;
        display: flex;
        justify-content: space-around;
        align-items: center;
        margin-bottom: 36px;
        flex-wrap: wrap;
        gap: 16px;
      }
      .meta-item {
        display: flex;
        flex-direction: column;
        text-align: left;
      }
      .meta-label {
        font-size: 0.75rem;
        text-transform: uppercase;
        color: var(--slate-400);
        font-weight: 700;
        letter-spacing: 0.05em;
      }
      .meta-value {
        font-size: 0.95rem;
        color: var(--slate-900);
      }
      .status-paid {
        color: var(--success-600);
      }
      .meta-divider {
        width: 1px;
        height: 32px;
        background: var(--slate-200);
      }

      .receipt-section {
        text-align: left;
        border-top: 1px solid var(--slate-200);
        padding-top: 24px;
        margin-bottom: 32px;
      }
      .receipt-section h3 {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--slate-900);
        margin-bottom: 16px;
      }
      .items-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-bottom: 20px;
      }
      .receipt-item {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 12px;
        border: 1px solid var(--slate-100);
        border-radius: var(--radius-md);
        background: #fafafa;
      }
      .receipt-img {
        width: 56px;
        height: 56px;
        object-fit: cover;
        border-radius: var(--radius-sm);
      }
      .receipt-item-details {
        flex: 1;
      }
      .receipt-item-details h4 {
        font-size: 0.92rem;
        color: var(--slate-800);
        margin-bottom: 2px;
      }
      .receipt-item-details p {
        font-size: 0.8rem;
        color: var(--slate-500);
      }
      .qty-badge {
        display: inline-block;
        font-size: 0.75rem;
        font-weight: 700;
        color: var(--slate-600);
        background: var(--slate-200);
        padding: 1px 6px;
        border-radius: 4px;
        margin-top: 4px;
      }
      .item-total {
        font-weight: 700;
        color: var(--slate-900);
      }

      .totals-breakdown {
        border-top: 1px solid var(--slate-200);
        padding-top: 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 0.9rem;
        color: var(--slate-600);
      }
      .row {
        display: flex;
        justify-content: space-between;
      }
      .row.discount {
        color: var(--success-600);
        font-weight: 600;
      }
      .row.total-row {
        border-top: 1px solid var(--slate-200);
        padding-top: 12px;
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--slate-900);
      }

      .address-preview {
        text-align: left;
        background: var(--slate-50);
        padding: 20px;
        border-radius: var(--radius-md);
        margin-bottom: 32px;
      }
      .address-preview h4 {
        font-size: 0.88rem;
        color: var(--slate-700);
        margin-bottom: 8px;
      }
      .address-preview p {
        font-size: 0.9rem;
        color: var(--slate-600);
        line-height: 1.5;
      }

      .actions {
        display: flex;
        justify-content: center;
      }
      .btn-continue {
        background: var(--primary-600);
        color: #ffffff;
        padding: 14px 32px;
        border-radius: var(--radius-md);
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        box-shadow: 0 4px 12px -2px rgba(79, 70, 229, 0.4);
        transition: all 0.15s;
      }
      .btn-continue:hover {
        background: var(--primary-700);
        transform: translateY(-1px);
      }

      @media (max-width: 640px) {
        .success-card {
          padding: 24px;
        }
        .order-meta-box {
          flex-direction: column;
          align-items: flex-start;
        }
        .meta-divider {
          display: none;
        }
      }
    `,
  ],
})
export class OrderSuccessPageComponent implements OnInit {
  readonly order = checkoutViews.latestOrder.signal();

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const orderId = this.route.snapshot.paramMap.get('id') ?? '';
    if (orderId) {
      fromOrderSuccessPage.entered.publish({ orderId });
    }
  }
}
