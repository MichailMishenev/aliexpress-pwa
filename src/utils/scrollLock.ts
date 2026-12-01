let locked = false;

export const lockScroll = () => {
  if (locked) return;
  locked = true;

  const root = document.documentElement;

  // Место под полоску скролла резервирует scrollbar-gutter: stable в index.css,
  // поэтому достаточно запретить прокрутку — интерфейс не сдвинется.
  root.style.overflow = 'hidden';

  // Зарезервированная зона скроллбара окрашивается фоном html.
  root.style.backgroundColor = '#2C2C2C';
};

export const unlockScroll = () => {
  locked = false;

  const root = document.documentElement;
  root.style.overflow = '';
  root.style.backgroundColor = '';
};
