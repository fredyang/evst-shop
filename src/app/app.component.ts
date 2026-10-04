import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './core/components/navbar/navbar.component';
import { FooterComponent } from './core/components/footer/footer.component';
import { ToastContainerComponent } from './core/components/toast-container/toast-container.component';
import { CartDrawerComponent } from './features/cart/components/cart-drawer/cart-drawer.component';
import { WishlistDrawerComponent } from './features/wishlist/components/wishlist-drawer/wishlist-drawer.component';
import { ProductDetailModalComponent } from './features/products/components/product-detail-modal/product-detail-modal.component';
import { StorageService } from './core/services/storage.service';
import { fromCartStorage } from './features/cart/evst/cart.events';
import { fromWishlist } from './features/wishlist/evst/wishlist.events';
import { CartItem } from './core/models/cart.model';
import { Product } from './core/models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    ToastContainerComponent,
    CartDrawerComponent,
    WishlistDrawerComponent,
    ProductDetailModalComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  constructor(private storage: StorageService) {}

  ngOnInit(): void {
    // Restore persistent cart from localStorage
    const savedCart = this.storage.getItem<CartItem[]>('novamart_cart', []);
    if (savedCart && savedCart.length > 0) {
      fromCartStorage.loaded.publish({ items: savedCart });
    }

    // Restore persistent wishlist from localStorage
    const savedWishlist = this.storage.getItem<Product[]>('novamart_wishlist', []);
    if (savedWishlist && savedWishlist.length > 0) {
      for (const prod of savedWishlist) {
        fromWishlist.toggleItem.publish({ product: prod });
      }
    }
  }
}
