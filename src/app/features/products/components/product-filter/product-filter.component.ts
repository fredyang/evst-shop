import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { productsViews } from '../../evst/products.state';
import { fromProductFilter } from '../../evst/products.events';
import { ProductCategory, ProductSortOption } from '../../../../core/models/product.model';

@Component({
  selector: 'app-product-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="filter-bar">
      <!-- Left: Quick Filter Chips -->
      <div class="chips-group">
        <button
          class="filter-chip"
          [class.active]="badgeFilter() === 'all'"
          (click)="setBadgeFilter('all')"
        >
          All Items
        </button>
        <button
          class="filter-chip"
          [class.active]="badgeFilter() === 'sale'"
          (click)="setBadgeFilter('sale')"
        >
          🔥 On Sale
        </button>
        <button
          class="filter-chip"
          [class.active]="badgeFilter() === 'new'"
          (click)="setBadgeFilter('new')"
        >
          ✨ New Arrivals
        </button>
        <button
          class="filter-chip"
          [class.active]="badgeFilter() === 'inStock'"
          (click)="setBadgeFilter('inStock')"
        >
          📦 In Stock
        </button>
      </div>

      <!-- Right Controls: Price Slider & Sorting -->
      <div class="controls-group">
        <!-- Price Slider -->
        <div class="price-slider-box">
          <label for="priceRange"
            >Max: <strong>\${{ maxPrice() }}</strong></label
          >
          <input
            id="priceRange"
            type="range"
            min="30"
            max="300"
            step="10"
            [value]="maxPrice()"
            (input)="onPriceChange($event)"
          />
        </div>

        <!-- Sort Dropdown -->
        <div class="sort-select-box">
          <label for="sortSelect">Sort:</label>
          <select id="sortSelect" [value]="sortOption()" (change)="onSortChange($event)">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="popularity">Most Popular</option>
          </select>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .filter-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 16px;
        padding: 16px 20px;
        background: #ffffff;
        border: 1px solid var(--border-color);
        border-radius: var(--radius-lg);
        margin-bottom: 24px;
        box-shadow: var(--shadow-sm);
      }

      .chips-group {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .filter-chip {
        padding: 7px 14px;
        font-size: 0.82rem;
        font-weight: 600;
        color: var(--slate-600);
        background: var(--slate-100);
        border-radius: 9999px;
        transition: all 0.15s ease;
      }
      .filter-chip:hover {
        background: var(--slate-200);
        color: var(--slate-900);
      }
      .filter-chip.active {
        background: var(--primary-600);
        color: #ffffff;
        box-shadow: 0 2px 6px -1px rgba(79, 70, 229, 0.4);
      }

      .controls-group {
        display: flex;
        align-items: center;
        gap: 20px;
        flex-wrap: wrap;
      }

      .price-slider-box {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 0.85rem;
        color: var(--slate-600);
      }
      .price-slider-box strong {
        color: var(--slate-900);
      }
      .price-slider-box input[type='range'] {
        width: 100px;
        accent-color: var(--primary-600);
        cursor: pointer;
      }

      .sort-select-box {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.85rem;
        color: var(--slate-600);
      }
      .sort-select-box select {
        padding: 6px 12px;
        border: 1px solid var(--slate-300);
        border-radius: var(--radius-md);
        background: #ffffff;
        color: var(--slate-800);
        font-weight: 500;
        outline: none;
        cursor: pointer;
      }
      .sort-select-box select:focus {
        border-color: var(--primary-500);
      }
    `,
  ],
})
export class ProductFilterComponent {
  readonly sortOption = productsViews.sortOption.signal();
  readonly maxPrice = productsViews.maxPrice.signal();
  readonly badgeFilter = productsViews.badgeFilter.signal();

  setBadgeFilter(filter: 'all' | 'sale' | 'new' | 'inStock'): void {
    fromProductFilter.badgeFilterSelected.publish({ filter });
  }

  onSortChange(event: Event): void {
    const sortOption = (event.target as HTMLSelectElement).value as ProductSortOption;
    fromProductFilter.sortOptionSelected.publish({ sortOption });
  }

  onPriceChange(event: Event): void {
    const maxPrice = Number((event.target as HTMLInputElement).value);
    fromProductFilter.priceRangeChanged.publish({ maxPrice });
  }
}
