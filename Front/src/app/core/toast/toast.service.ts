import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: number;
  message: string;
}

const TOAST_DURATION_MS = 3500;
const MAX_VISIBLE_TOASTS = 3;

/** Notifications discrètes et éphémères, affichées par `ToastOutlet`. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 0;
  private readonly items = signal<readonly Toast[]>([]);

  readonly toasts = this.items.asReadonly();

  show(message: string): void {
    const toast: Toast = { id: this.nextId++, message };
    this.items.update((toasts) => [...toasts, toast].slice(-MAX_VISIBLE_TOASTS));
    setTimeout(() => this.dismiss(toast.id), TOAST_DURATION_MS);
  }

  dismiss(id: number): void {
    this.items.update((toasts) => toasts.filter((toast) => toast.id !== id));
  }
}
