export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface ToastState {
  visible: boolean;
  type: NotificationType;
  title: string;
  message: string;
}

const TOAST_DURATION_MS = 4000;
const TOAST_EVENT = 'rml:toast';
const LOADING_EVENT = 'rml:loading';

/**
 * Serviço estático de notificações.
 * Não requer injeção — use diretamente via NotificationService.success(...).
 *
 * Comunicação com o componente de UI via CustomEvents no window.
 */
export class NotificationService {
  static success(title: string, message = ''): void {
    NotificationService.dispatch(TOAST_EVENT, { visible: true, type: 'success', title, message });
    NotificationService.scheduleHide(TOAST_EVENT);
  }

  static error(title: string, message = ''): void {
    NotificationService.dispatch(TOAST_EVENT, { visible: true, type: 'error', title, message });
    NotificationService.scheduleHide(TOAST_EVENT);
  }

  static info(title: string, message = ''): void {
    NotificationService.dispatch(TOAST_EVENT, { visible: true, type: 'info', title, message });
    NotificationService.scheduleHide(TOAST_EVENT);
  }

  static warning(title: string, message = ''): void {
    NotificationService.dispatch(TOAST_EVENT, { visible: true, type: 'warning', title, message });
    NotificationService.scheduleHide(TOAST_EVENT);
  }

  static loading(message = 'Carregando...'): void {
    NotificationService.dispatch(LOADING_EVENT, { visible: true, message });
  }

  static hideLoading(): void {
    NotificationService.dispatch(LOADING_EVENT, { visible: false, message: '' });
  }

  private static timer: ReturnType<typeof setTimeout> | null = null;

  private static dispatch(event: string, detail: unknown): void {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new CustomEvent(event, { detail }));
  }

  private static scheduleHide(event: string): void {
    if (NotificationService.timer) clearTimeout(NotificationService.timer);
    NotificationService.timer = setTimeout(() => {
      NotificationService.dispatch(event, { visible: false, type: 'info', title: '', message: '' });
    }, TOAST_DURATION_MS);
  }
}
