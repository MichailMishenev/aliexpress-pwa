import { useEffect, useRef } from 'react';
import { useCartStore } from '../store/useCartStore';
import { formatPrice } from '../utils/formatPrice';
import {
  notificationsSupported,
  registerNotificationWorker,
  requestNotificationPermission,
  showSystemNotification,
} from '../utils/notifications';

export function useAppNotifications() {
  const cartItems = useCartStore((s) => s.items);
  const cartItemsRef = useRef(cartItems);
  const notificationIndex = useRef(0);

  useEffect(() => {
    cartItemsRef.current = cartItems;
  }, [cartItems]);

  useEffect(() => {
    if (!notificationsSupported()) return;

    // На телефоне уведомление показывает только service worker
    void registerNotificationWorker();

    if (Notification.permission !== 'default') return;
    const removeListeners = () => {
      window.removeEventListener('click', askOnGesture);
      window.removeEventListener('keydown', askOnGesture);
    };

    const askOnGesture = () => {
      void requestNotificationPermission();
      removeListeners();
    };

    window.addEventListener('click', askOnGesture);
    window.addEventListener('keydown', askOnGesture);

    return removeListeners;
  }, []);

  useEffect(() => {
    if (!notificationsSupported()) return;

    const sendNotification = () => {
      if (Notification.permission !== 'granted') return;

      const items = cartItemsRef.current;
      const idx = notificationIndex.current % 5;
      let body = '';

      switch (idx) {
        case 0:
          if (items.length > 0) {
            const total = items.reduce(
              (sum, i) => sum + i.product.price * i.quantity,
              0
            );
            body = `У вас в корзине товаров на ${formatPrice(total)}. Оформите заказ со скидкой!`;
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

      void showSystemNotification({
        title: 'AliExpress Clone',
        body,
        tag: 'aliexpress-reminder',
        url: '/',
      });

      notificationIndex.current += 1;
    };

    const timeout = window.setTimeout(sendNotification, 5000);
    const interval = window.setInterval(sendNotification, 60000);

    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);
}