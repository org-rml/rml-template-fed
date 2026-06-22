import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import { ToastState } from '../../services/notification/notification.service';

@Component({
  selector: 'app-toast',
  imports: [NgClass],
  template: `
    @if (state.visible) {
      <div
        class="toast-container position-fixed bottom-0 end-0 p-3"
        style="z-index: 9999;"
        role="alert"
        aria-live="assertive"
      >
        <div class="toast show border-0 shadow" [ngClass]="toastClass">
          <div class="toast-header border-0">
            <i class="bi me-2" [ngClass]="iconClass"></i>
            <strong class="me-auto">{{ state.title }}</strong>
            <button type="button" class="btn-close btn-close-white" (click)="hide()" aria-label="Fechar"></button>
          </div>
          @if (state.message) {
            <div class="toast-body">{{ state.message }}</div>
          }
        </div>
      </div>
    }
  `,
})
export class ToastComponent implements OnInit, OnDestroy {
  state: ToastState = { visible: false, type: 'info', title: '', message: '' };

  private readonly onToast = (event: Event) => {
    this.state = (event as CustomEvent<ToastState>).detail;
  };

  ngOnInit(): void {
    window.addEventListener('rml:toast', this.onToast);
  }

  ngOnDestroy(): void {
    window.removeEventListener('rml:toast', this.onToast);
  }

  hide(): void {
    this.state = { ...this.state, visible: false };
  }

  get toastClass(): string {
    const map: Record<string, string> = {
      success: 'bg-success text-white',
      error: 'bg-danger text-white',
      warning: 'bg-warning text-dark',
      info: 'bg-info text-white',
    };
    return map[this.state.type] ?? '';
  }

  get iconClass(): string {
    const map: Record<string, string> = {
      success: 'bi-check-circle-fill',
      error: 'bi-x-circle-fill',
      warning: 'bi-exclamation-triangle-fill',
      info: 'bi-info-circle-fill',
    };
    return map[this.state.type] ?? '';
  }
}
