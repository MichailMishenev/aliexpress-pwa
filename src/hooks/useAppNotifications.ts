import { useEffect, useRef } from 'react';
import { useCartStore } from '../store/useCartStore';

export function useAppNotifications() {
  const cartItems = useCartStore((s) => s.items);
  const notificationIndex = useRef(0);

  useEffect(() => {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (Notification.permission !== 'granted') return;

    const sendNotification = async () => {
      let registration: ServiceWorkerRegistration | undefined;

      if ('serviceWorker' in navigator) {
        registration = await navigator.serviceWorker.getRegistration();
        if (!registration) {
          registration = await navigator.serviceWorker.ready;
        }
      }

      if (!registration) {
        console.warn('Service Worker не зарегистрирован, уведомление не отправлено');
        return;
      }

      const idx = notificationIndex.current % 5;

      const title = 'AliExpress Clone';
      const icon = '/icon-192x192.png';
      let body = '';
      let tag = '';

      switch (idx) {
        case 0:
          if (cartItems.length > 0) {
            const total = cartItems.reduce(
              (sum, i) => sum + i.product.price * i.quantity,
              0
            );
            body = `У вас в корзине товаров на ${total} ₽. Оформите заказ со скидкой!`;
            tag = 'cart';
          } else {
            body = 'Скидки до 70% на электронику! Успейте купить.';
            tag = 'sale';
          }
          break;
        case 1:
          body = 'Распродажа 11.11! Скидки на все категории товаров до 50%.';
          tag = 'sale-11';
          break;
        case 2:
          body = 'Ваша бронь отеля в "Золотое кольцо" ждет подтверждения!';
          tag = 'hotel';
          break;
        case 3:
          body = 'Бесплатная доставка при заказе от 3000 ₽.';
          tag = 'delivery';
          break;
        case 4:
          body = 'Новинки в категории "Электроника"! Смотрите первыми.';
          tag = 'new';
          break;
      }

      await registration.showNotification(title, { body, icon, tag });
      notificationIndex.current += 1;
    };

    const timeout = setTimeout(sendNotification, 5000);
    const interval = setInterval(sendNotification, 60000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [cartItems]);
}