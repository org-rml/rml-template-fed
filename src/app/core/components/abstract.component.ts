import { Injectable, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';

/**
 * Classe base para componentes com Subscriptions.
 * Garante o unsubscribe automático no ngOnDestroy.
 *
 * Uso: extends AbstractComponent
 * Para adicionar subscriptions: this.subs = minhaSubscription
 */
@Injectable()
export abstract class AbstractComponent implements OnDestroy {
  protected subscriptions: Subscription[] = [];

  set subs(subscription: Subscription) {
    this.subscriptions.push(subscription);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
  }
}
