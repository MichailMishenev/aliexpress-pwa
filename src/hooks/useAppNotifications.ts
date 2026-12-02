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

  const showNotification = (title: string, body: string) => {
    if (Notification.permission !== 'granted') return;

    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: 'SHOW_NOTIFICATION',
        title,
        body
      });
    } else {
      new Notification(title, { body, icon: '/icon-192x192.png' });
    }
  };

  useEffect(() => {
    if (Notification.permission !== 'granted') return;

    const sendNotification = () => {
      const idx = notificationIndex.current % 5;
      
      const title = 'AliExpress Clone';
      let body = '';

      switch (idx) {
        case 0:
          if (cartItems.length > 0) {
            const total = cartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
            body = `У вас в корзине товаров на ${total} ₽. Оформите заказ со скидкой!`;
          } else {
            body = 'Скидки до 70% на электронику! Успейте купить.';
          }
          break;
        case 1:
          body = 'Распродажа 11.11! Скидки на все категории товаров до 50%.';
          break;
        case 2:
          body = 'Ваша бронь отеля в "Золотое кольцо" ждет подтверждения!';
          break;
        case 3:
          body = 'Бесплатная доставка при заказе от 3000 ₽.';
          break;
        case 4:
          body = 'Новинки в категории "Электроника"! Смотрите первыми.';
          break;
      }

      showNotification(title, body);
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