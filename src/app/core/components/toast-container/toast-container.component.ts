import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { uiViews } from '../../../features/ui/evst/ui.state';
import { fromToast } from '../../../features/ui/evst/ui.events';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-stack" aria-live="polite">
      @for (toast of toasts(); track toast.id) {
        <div class="toast-item animate-slide-down" [class]="'toast-' + toast.type">
          <div class="toast-icon">
            @switch (toast.type) {
              @case ('success') {
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="9" fill="#10B981" fill-opacity="0.2" />
                  <path
                    d="M6 10L9 13L14 7"
                    stroke="#059669"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              }
              @case ('warning') {
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 3L18 17H2L10 3Z" fill="#F59E0B" fill-opacity="0.2" />
                  <path
                    d="M10 8V12M10 14.5V15"
                    stroke="#D97706"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              }
              @case ('error') {
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="9" fill="#EF4444" fill-opacity="0.2" />
                  <path
                    d="M7 7L13 13M13 7L7 13"
                    stroke="#DC2626"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              }
              @default {
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="9" fill="#6366F1" fill-opacity="0.2" />
                  <path
                    d="M10 6V10M10 13V14"
                    stroke="#4F46E5"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              }
            }
          </div>
          <div class="toast-content">
            <p class="toast-message">{{ toast.message }}</p>
          </div>
          <button class="toast-close" (click)="dismiss(toast.id)" aria-label="Close">
            &times;
          </button>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .toast-stack {
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
        max-width: 380px;
        width: calc(100% - 48px);
        pointer-events: none;
      }
      .toast-item {
        pointer-events: auto;
        display: flex;
        align-items: center;
        gap: 12px;
        background: #ffffff;
        padding: 14px 16px;
        border-radius: var(--radius-md);
        box-shadow:
          0 10px 25px -5px rgba(15, 23, 42, 0.15),
          0 4px 6px -2px rgba(15, 23, 42, 0.05);
        border-left: 4px solid var(--primary-500);
        border: 1px solid var(--slate-200);
        transition: all 0.2s ease;
      }
      .toast-success {
        border-left: 4px solid var(--success-500);
      }
      .toast-warning {
        border-left: 4px solid var(--warning-500);
      }
      .toast-error {
        border-left: 4px solid var(--danger-500);
      }
      .toast-info {
        border-left: 4px solid var(--primary-500);
      }

      .toast-icon {
        flex-shrink: 0;
        display: flex;
        align-items: center;
      }
      .toast-content {
        flex: 1;
      }
      .toast-message {
        font-size: 0.9rem;
        font-weight: 500;
        color: var(--slate-800);
        margin: 0;
      }
      .toast-close {
        font-size: 1.3rem;
        line-height: 1;
        color: var(--slate-400);
        padding: 4px;
        border-radius: 4px;
        transition: color 0.15s;
      }
      .toast-close:hover {
        color: var(--slate-700);
      }
    `,
  ],
})
export class ToastContainerComponent {
  readonly toasts = uiViews.toasts.signal();

  dismiss(id: string): void {
    fromToast.dismissed.publish({ id });
  }
}
