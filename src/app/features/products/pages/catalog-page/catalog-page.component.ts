import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { productsViews } from '../../evst/products.state';
import { fromCatalogPage } from '../../evst/products.events';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductFilterComponent } from '../../components/product-filter/product-filter.component';

@Component({
  selector: 'app-catalog-page',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, ProductFilterComponent],
  template: `
    <main class="catalog-page">
      <!-- Hero Banner -->
      <section class="hero-section">
        <div class="hero-container">
          <div class="hero-content">
            <span class="hero-tag">
              <span class="hero-tag-dot" aria-hidden="true"></span>
              Event-First NgRx Demo
            </span>
            <h1 class="hero-title">Design-Led Essentials for Everyday Living</h1>
            <p class="hero-subtitle">
              Engineered audio, minimal workwear, artisan home decor, and trail essentials crafted
              for quality and longevity.
            </p>
            <div class="hero-stats">
              <div class="stat-item">
                <span class="stat-number">12+</span>
                <span class="stat-label">Curated Products</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-number">4.8★</span>
                <span class="stat-label">Avg Customer Rating</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-number">100%</span>
                <span class="stat-label">Carbon Neutral Shipping</span>
              </div>
            </div>
          </div>

          <a
            href="https://code.semanticsworks.com/evst/"
            target="_blank"
            rel="noopener noreferrer"
            class="hero-brand-card"
            aria-label="Explore EVST API Documentation"
          >
            <img src="evst-logo.png" alt="EVST Logo" class="hero-brand-logo" />
            <div class="hero-brand-caption">
              <span class="hero-brand-name">Powered by EVST</span>
              <span class="hero-brand-sub">Event · View · State · Task</span>
            </div>
          </a>
        </div>
      </section>

      <!-- Main Catalog Content -->
      <div class="catalog-container">
        <!-- Header Info -->
        <div class="catalog-header">
          <div>
            <h2 class="section-title">
              @if (searchQuery()) {
                Results for "{{ searchQuery() }}"
              } @else {
                {{ selectedCategory() === 'All' ? 'All Products' : selectedCategory() }}
              }
            </h2>
            <p class="section-subtitle">
              Showing {{ products().length }} {{ products().length === 1 ? 'item' : 'items' }}
            </p>
          </div>
        </div>

        <!-- Filter Bar -->
        <app-product-filter />

        <!-- Loading State -->
        @if (loading()) {
          <div class="loading-state">
            <div class="spinner"></div>
            <p>Loading curated catalog...</p>
          </div>
        } @else if (error()) {
          <!-- Error State -->
          <div class="error-state">
            <p class="error-msg">{{ error() }}</p>
            <button class="btn-retry" (click)="retryLoad()">Retry</button>
          </div>
        } @else if (products().length === 0) {
          <!-- Empty State -->
          <div class="empty-results">
            <div class="empty-icon">🔍</div>
            <h3>No matching products found</h3>
            <p>Try clearing your search terms or expanding your filter criteria.</p>
            <button class="btn-reset" (click)="resetFilters()">Reset All Filters</button>
          </div>
        } @else {
          <!-- Products Grid -->
          <div class="products-grid">
            @for (prod of products(); track prod.id) {
              <app-product-card [product]="prod" />
            }
          </div>
        }
      </div>
    </main>
  `,
  styles: [
    `
      .catalog-page {
        min-height: 80vh;
      }

      /* Hero Section */
      .hero-section {
        background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #312e81 100%);
        color: #ffffff;
        padding: 56px 24px 64px;
        margin-bottom: 36px;
        position: relative;
        overflow: hidden;
      }
      .hero-section::before {
        content: '';
        position: absolute;
        top: -50%;
        right: -20%;
        width: 600px;
        height: 600px;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
      }
      .hero-container {
        max-width: 1280px;
        margin: 0 auto;
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 32px;
      }
      .hero-content {
        max-width: 680px;
      }
      .hero-brand-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        padding: 20px 24px;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(165, 180, 252, 0.25);
        backdrop-filter: blur(12px);
        text-decoration: none;
        transition:
          transform 0.2s ease,
          border-color 0.2s ease,
          box-shadow 0.2s ease;
        flex-shrink: 0;
      }
      .hero-brand-card:hover {
        transform: translateY(-3px);
        border-color: rgba(165, 180, 252, 0.55);
        box-shadow: 0 12px 30px -8px rgba(99, 102, 241, 0.4);
      }
      .hero-brand-logo {
        width: 112px;
        height: 112px;
        object-fit: contain;
        filter: drop-shadow(0 12px 24px rgba(15, 23, 42, 0.55));
      }
      .hero-brand-caption {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
      }
      .hero-brand-name {
        font-family: var(--font-display);
        font-size: 0.9rem;
        font-weight: 700;
        color: #ffffff;
        letter-spacing: 0.02em;
      }
      .hero-brand-sub {
        font-size: 0.72rem;
        font-weight: 600;
        color: #a5b4fc;
        letter-spacing: 0.06em;
        text-transform: uppercase;
      }
      @media (max-width: 900px) {
        .hero-brand-card {
          display: none;
        }
      }
      .hero-tag {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: linear-gradient(135deg, rgba(99, 102, 241, 0.28), rgba(124, 58, 237, 0.22));
        border: 1px solid rgba(165, 180, 252, 0.42);
        box-shadow: 0 0 20px rgba(99, 102, 241, 0.25);
        color: #e0e7ff;
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        padding: 6px 14px;
        border-radius: 9999px;
        margin-bottom: 18px;
        backdrop-filter: blur(8px);
      }
      .hero-tag-dot {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: #38bdf8;
        box-shadow: 0 0 8px #38bdf8;
      }
      .hero-title {
        font-family: var(--font-display);
        font-size: 2.5rem;
        font-weight: 800;
        line-height: 1.15;
        letter-spacing: -0.03em;
        margin-bottom: 16px;
      }
      .hero-subtitle {
        font-size: 1.05rem;
        color: #cbd5e1;
        line-height: 1.6;
        margin-bottom: 32px;
      }

      .hero-stats {
        display: flex;
        align-items: center;
        gap: 24px;
        flex-wrap: wrap;
      }
      .stat-item {
        display: flex;
        flex-direction: column;
      }
      .stat-number {
        font-family: var(--font-display);
        font-size: 1.3rem;
        font-weight: 800;
        color: #ffffff;
      }
      .stat-label {
        font-size: 0.78rem;
        color: #94a3b8;
      }
      .stat-divider {
        width: 1px;
        height: 32px;
        background: rgba(255, 255, 255, 0.15);
      }

      /* Catalog Container */
      .catalog-container {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 24px 48px;
      }

      .catalog-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        margin-bottom: 20px;
      }
      .section-title {
        font-family: var(--font-display);
        font-size: 1.7rem;
        font-weight: 800;
        color: var(--slate-900);
        letter-spacing: -0.02em;
      }
      .section-subtitle {
        font-size: 0.88rem;
        color: var(--slate-500);
        margin-top: 2px;
      }

      /* Products Grid */
      .products-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 24px;
      }

      .loading-state {
        padding: 60px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        color: var(--slate-500);
        font-weight: 500;
      }
      .spinner {
        width: 40px;
        height: 40px;
        border: 3px solid var(--slate-200);
        border-top-color: var(--primary-600);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      .empty-results {
        padding: 60px 24px;
        text-align: center;
        background: #ffffff;
        border-radius: var(--radius-lg);
        border: 1px dashed var(--slate-300);
      }
      .empty-icon {
        font-size: 2.5rem;
        margin-bottom: 12px;
      }
      .empty-results h3 {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--slate-800);
        margin-bottom: 6px;
      }
      .empty-results p {
        color: var(--slate-500);
        font-size: 0.9rem;
        margin-bottom: 20px;
      }
      .btn-reset {
        background: var(--primary-600);
        color: #ffffff;
        padding: 10px 20px;
        border-radius: var(--radius-md);
        font-weight: 600;
        font-size: 0.88rem;
        transition: background 0.15s;
      }
      .btn-reset:hover {
        background: var(--primary-700);
      }

      .error-state {
        text-align: center;
        padding: 40px;
      }
      .error-msg {
        color: var(--danger-500);
        margin-bottom: 12px;
        font-weight: 600;
      }
      .btn-retry {
        padding: 8px 18px;
        background: var(--slate-800);
        color: #ffffff;
        border-radius: var(--radius-md);
      }

      @media (max-width: 640px) {
        .hero-title {
          font-size: 1.85rem;
        }
        .products-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class CatalogPageComponent implements OnInit {
  readonly products = productsViews.filteredProducts.signal();
  readonly loading = productsViews.loading.signal();
  readonly error = productsViews.error.signal();
  readonly selectedCategory = productsViews.selectedCategory.signal();
  readonly searchQuery = productsViews.searchQuery.signal();

  ngOnInit(): void {
    fromCatalogPage.entered.publish();
  }

  retryLoad(): void {
    fromCatalogPage.loadRetried.publish();
  }

  resetFilters(): void {
    fromCatalogPage.filtersReset.publish();
  }
}
