import { ErrorHandler, inject, Injectable, Injector, NgZone } from '@angular/core';
import { Router } from '@angular/router';

@Injectable()
export class AppErrorHandler implements ErrorHandler {
  private readonly _injector = inject(Injector);

  handleError(error: unknown): void {
    console.error('[AppErrorHandler]', error);

    const router = this._injector.get(Router);
    const ngZone = this._injector.get(NgZone);
    const status = (error as { status?: number })?.status;

    ngZone.runGuarded(() => {
      router.navigate([`erro/${status ?? 500}`], { skipLocationChange: true });
    });
  }
}
