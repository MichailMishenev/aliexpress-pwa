export interface SystemNotificationPayload {
  title: string;
  body: string;
  /** Куда перейти по клику на уведомление */
  url?: string;
  /** Одинаковый tag заменяет предыдущее уведомление вместо создания нового */
  tag?: string;
}

const SW_URL = '/notification-sw.js';
const ICON_URL = '/icon-192x192.png';
const SW_READY_TIMEOUT = 5000;

let registrationPromise: Promise<ServiceWorkerRegistration | null> | null = null;

/**
 * Уведомления доступны только при наличии Notification API и service worker.
 * На мобильных браузерах показать уведомление можно ТОЛЬКО через service worker.
 */
export function notificationsSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof Notification !== 'undefined' &&
    'serviceWorker' in navigator
  );
}

export function getNotificationPermission():
  | NotificationPermission
  | 'unsupported' {
  if (!notificationsSupported()) return 'unsupported';
  return Notification.permission;
}

export function registerNotificationWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return Promise.resolve(null);
  }

  if (!registrationPromise) {
    registrationPromise = (async () => {
      const existing = await navigator.serviceWorker.getRegistration('/');
      if (existing) return existing;

      if (import.meta.env.PROD) {
        // В production service worker ставит vite-plugin-pwa (Workbox),
        // а обработчики уведомлений подключены в него через importScripts.
        // Регистрировать второй воркер на том же scope нельзя — он заменит PWA-воркер.
        return waitForActiveWorker();
      }

      // В dev-режиме Workbox-воркера нет, поэтому ставим отдельный воркер уведомлений
      try {
        return await navigator.serviceWorker.register(SW_URL, { scope: '/' });
      } catch (error) {
        console.warn(
          'Не удалось зарегистрировать service worker уведомлений',
          error
        );
        return null;
      }
    })();
  }

  return registrationPromise;
}

/**
 * Запрос разрешения нужно вызывать из обработчика пользовательского жеста
 * (click/keydown/touch), иначе Chrome на Android и Safari на iOS молча
 * проигнорируют вызов.
 */
export function requestNotificationPermission(): Promise<
  NotificationPermission | 'unsupported'
> {
  if (!notificationsSupported()) return Promise.resolve('unsupported');
  if (Notification.permission !== 'default') {
    return Promise.resolve(Notification.permission);
  }

  try {
    return Notification.requestPermission().catch(() => Notification.permission);
  } catch {
    return Promise.resolve(Notification.permission);
  }
}

function waitForActiveWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) return Promise.resolve(null);

  return new Promise((resolve) => {
    const timer = window.setTimeout(() => resolve(null), SW_READY_TIMEOUT);

    navigator.serviceWorker.ready
      .then((registration) => {
        window.clearTimeout(timer);
        resolve(registration);
      })
      .catch(() => {
        window.clearTimeout(timer);
        resolve(null);
      });
  });
}

/**
 * Показывает системное уведомление.
 * Основной путь — registration.showNotification() из активного service worker
 * (работает на Android и iOS), резервный — конструктор new Notification()
 * (только десктопные браузеры без service worker).
 */
export async function showSystemNotification({
  title,
  body,
  url = '/',
  tag,
}: SystemNotificationPayload): Promise<boolean> {
  if (!notificationsSupported() || Notification.permission !== 'granted') {
    return false;
  }

  const registration = await registerNotificationWorker();
  const activeRegistration =
    registration && registration.active
      ? registration
      : await waitForActiveWorker();

  if (activeRegistration) {
    try {
      await activeRegistration.showNotification(title, {
        body,
        icon: ICON_URL,
        badge: ICON_URL,
        tag,
        data: { url },
      });
      return true;
    } catch (error) {
      console.warn('Service worker не смог показать уведомление', error);
    }
  }

  try {
    new Notification(title, { body, icon: ICON_URL });
    return true;
  } catch {
    return false;
  }
}
