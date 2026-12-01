export interface CategoryTree {
  id: string;
  name: string;
  children?: CategoryTree[];
}

export const categoryTree: CategoryTree[] = [
  {
    id: 'electronics',
    name: 'Электроника',
    children: [
      { id: 'smartphones', name: 'Смартфоны' },
      { id: 'audio', name: 'Аудиотехника' },
      { id: 'gaming', name: 'Игровые консоли' },
    ],
  },
  {
    id: 'computers',
    name: 'Компьютеры',
    children: [
      { id: 'laptops', name: 'Ноутбуки' },
      { id: 'peripherals', name: 'Периферия' },
    ],
  },
  {
    id: 'home',
    name: 'Товары для дома',
    children: [
      {
        id: 'appliances',
        name: 'Техника',
        children: [
          { id: 'tvs', name: 'Телевизоры' },
          { id: 'vacuums', name: 'Пылесосы' },
        ],
      },
      { id: 'kitchen', name: 'Для кухни' },
    ],
  },
  {
    id: 'clothing',
    name: 'Одежда',
  },
];
