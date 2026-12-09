import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="site-footer">
      <!-- Trust Badges & Highlights -->
      <div class="features-bar">
        <div class="footer-container features-grid">
          <div class="feature-item">
            <div class="feature-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <div>
              <h4>Free Fast Shipping</h4>
              <p>On all domestic orders over $75</p>
            </div>
          </div>

          <div class="feature-item">
            <div class="feature-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div>
              <h4>100% Secure Checkout</h4>
              <p>256-bit encrypted transactions</p>
            </div>
          </div>

          <div class="feature-item">
            <div class="feature-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
            </div>
            <div>
              <h4>30-Day Easy Returns</h4>
              <p>Hassle-free refunds & exchanges</p>
            </div>
          </div>

          <div class="feature-item">
            <div class="feature-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 14 14" />
              </svg>
            </div>
            <div>
              <h4>24/7 Dedicated Support</h4>
              <p>Live chat & email assistance</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Footer Columns -->
      <div class="footer-container main-footer-grid">
        <div class="footer-col brand-col">
          <div class="brand">
            <div class="logo-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  stroke="currentColor"
                  stroke-width="2.2"
                />
              </svg>
            </div>
            <span class="brand-text">Nova<span>Mart</span></span>
          </div>
          <p class="brand-desc">
            Next-generation lifestyle e-commerce powered by <strong>Angular</strong> and
            <strong>EVST</strong>
            (Event, View, State, Task facade for NgRx Store).
          </p>
        </div>

        <div class="footer-col">
          <h4>Explore Shop</h4>
          <ul>
            <li><a href="#">Electronics & Audio</a></li>
            <li><a href="#">Fashion & Apparel</a></li>
            <li><a href="#">Home & Living</a></li>
            <li><a href="#">Wellness & Outdoor</a></li>
            <li><a href="#">New Arrivals</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Customer Care</h4>
          <ul>
            <li><a href="#">Order Tracking</a></li>
            <li><a href="#">Shipping Policies</a></li>
            <li><a href="#">Returns & Exchanges</a></li>
            <li><a href="#">Warranty Information</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>State Architecture</h4>
          <p class="arch-note">Built using <code>&#64;evst/ngrx-store</code>:</p>
          <ul class="arch-list">
            <li><span>Event:</span> <code>fromSource.publish()</code></li>
            <li><span>View:</span> <code>views.slice.signal()</code></li>
            <li><span>State:</span> <code>evst().view().state()</code></li>
            <li><span>Task:</span> <code>evst().task((on, views) => (...))</code></li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="bottom-bar">
        <div class="footer-container bottom-container">
          <p>&copy; 2026 NovaMart Inc. Built with Angular & EVST.</p>
          <div class="tech-tags">
            <span class="tech-tag">&#64;angular/core 22</span>
            <span class="tech-tag">&#64;evst/ngrx-store 0.5.0</span>
            <span class="tech-tag">&#64;ngrx/store 22.0.1</span>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      .site-footer {
        background: var(--slate-900);
        color: var(--slate-300);
        margin-top: 60px;
      }
      .footer-container {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 24px;
      }

      .features-bar {
        border-bottom: 1px solid var(--slate-800);
        padding: 36px 0;
      }
      .features-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 24px;
      }
      .feature-item {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .feature-icon {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        background: rgba(99, 102, 241, 0.15);
        color: var(--primary-500);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .feature-item h4 {
        color: #ffffff;
        font-size: 0.95rem;
        margin-bottom: 2px;
      }
      .feature-item p {
        font-size: 0.8rem;
        color: var(--slate-400);
      }

      .main-footer-grid {
        padding: 50px 24px;
        display: grid;
        grid-template-columns: 2fr 1fr 1fr 1.5fr;
        gap: 40px;
      }
      .brand-col .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 16px;
      }
      .logo-mark {
        width: 32px;
        height: 32px;
        background: var(--primary-600);
        color: #ffffff;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .brand-text {
        font-family: var(--font-display);
        font-size: 1.3rem;
        font-weight: 800;
        color: #ffffff;
      }
      .brand-text span {
        color: var(--accent-400);
      }
      .brand-desc {
        font-size: 0.88rem;
        line-height: 1.6;
        color: var(--slate-400);
        max-width: 340px;
      }
      .brand-desc strong {
        color: #ffffff;
      }

      .footer-col h4 {
        color: #ffffff;
        font-size: 0.95rem;
        margin-bottom: 16px;
        font-weight: 700;
      }
      .footer-col ul {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .footer-col a {
        color: var(--slate-400);
        font-size: 0.88rem;
        transition: color 0.15s;
      }
      .footer-col a:hover {
        color: #ffffff;
      }

      .arch-note {
        font-size: 0.85rem;
        color: var(--slate-400);
        margin-bottom: 8px;
      }
      .arch-note code {
        color: var(--accent-400);
        background: var(--slate-800);
        padding: 2px 6px;
        border-radius: 4px;
      }
      .arch-list {
        list-style: none;
        font-size: 0.82rem;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .arch-list li span {
        color: var(--primary-500);
        font-weight: 600;
      }
      .arch-list li code {
        color: var(--slate-300);
      }

      .bottom-bar {
        border-top: 1px solid var(--slate-800);
        padding: 20px 0;
        font-size: 0.82rem;
        color: var(--slate-500);
      }
      .bottom-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
      }
      .tech-tags {
        display: flex;
        gap: 8px;
      }
      .tech-tag {
        background: var(--slate-800);
        color: var(--slate-400);
        padding: 2px 8px;
        border-radius: 9999px;
        font-size: 0.75rem;
      }

      @media (max-width: 900px) {
        .main-footer-grid {
          grid-template-columns: 1fr 1fr;
        }
      }
      @media (max-width: 600px) {
        .main-footer-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class FooterComponent {}
