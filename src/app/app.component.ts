import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './core/components/navbar/navbar.component';
import { FooterComponent } from './core/components/footer/footer.component';
import { ToastContainerComponent } from './core/components/toast-container/toast-container.component';
import { CartDrawerComponent } from './features/cart/components/cart-drawer/cart-drawer.component';
import { WishlistDrawerComponent } from './features/wishlist/components/wishlist-drawer/wishlist-drawer.component';
import { ProductDetailModalComponent } from './features/products/components/product-detail-modal/product-detail-modal.component';
import { fromAppShell } from './app.events';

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
  ngOnInit(): void {
    fromAppShell.initialized.publish();
  }
}
