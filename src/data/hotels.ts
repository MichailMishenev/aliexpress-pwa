import hotel1 from '../assets/hotels/hotel1.png';
import hotel2 from '../assets/hotels/hotel2.png';
import hotel3 from '../assets/hotels/hotel3.png';
import hotel4 from '../assets/hotels/hotel4.png';
import hotel5 from '../assets/hotels/hotel5.png';
import hotel6 from '../assets/hotels/hotel6.png';
import hotel7 from '../assets/hotels/hotel7.png';
import hotel8 from '../assets/hotels/hotel8.png';
import hotel9 from '../assets/hotels/hotel9.png';
import hotel10 from '../assets/hotels/hotel10.png';
import room1 from '../assets/hotels/rooms/room1.png';
import room2 from '../assets/hotels/rooms/room2.png';
import room3 from '../assets/hotels/rooms/room3.png';
import room4 from '../assets/hotels/rooms/room4.png';
import room5 from '../assets/hotels/rooms/room5.png';

export interface Room {
  id: number;
  title: string;
  price: number;
  image: string;
}

export interface Hotel {
  id: number;
  title: string;
  stars: number;
  price: number;
  oldPrice?: number;
  image: string;
  address: string;
  desc: string;
  rooms: Room[];
}

const roomImages = [room1, room2, room3, room4, room5];
const roomTitles = [
  'Стандарт',
  'Стандарт Улучшенный',
  'Комфорт',
  'Комфорт с видом',
  'Люкс',
];

const generateRooms = (basePrice: number, hotelId: number): Room[] => {
  return roomTitles.map((title, idx) => ({
    id: idx + 1,
    title: title,
    price: basePrice + idx * (300 + hotelId * 50),
    image: roomImages[(idx + hotelId) % roomImages.length],
  }));
};

export const hotelsData: Hotel[] = [
  {
    id: 1,
    title: 'Золотое кольцо',
    stars: 4,
    price: 5913,
    oldPrice: 6358,
    image: hotel1,
    address: 'ул. Лесная, 61к2',
    desc: 'Отель построен в 2006 году. Гости могут насладиться великолепным видом из окна и прогулками по набережной.',
    rooms: generateRooms(5913, 1),
  },
  {
    id: 2,
    title: 'Д 3',
    stars: 3,
    price: 3627,
    oldPrice: 3900,
    image: hotel2,
    address: 'ул. Мира, 12',
    desc: 'Уютный отель в центре города с отличным сервисом.',
    rooms: generateRooms(3627, 2),
  },
  {
    id: 3,
    title: 'Скворечник',
    stars: 4,
    price: 3981,
    oldPrice: 4280,
    image: hotel3,
    address: 'Парковая зона',
    desc: 'Тихий отель в лесу, идеально для отдыха от городской суеты.',
    rooms: generateRooms(3981, 3),
  },
  {
    id: 4,
    title: 'Океан Плаза',
    stars: 5,
    price: 8900,
    oldPrice: 9500,
    image: hotel4,
    address: 'Набережная, 1',
    desc: 'Роскошный отель с видом на океан и собственным пляжем.',
    rooms: generateRooms(8900, 4),
  },
  {
    id: 5,
    title: 'Горный воздух',
    stars: 4,
    price: 7200,
    oldPrice: 8000,
    image: hotel5,
    address: 'Горная ул., 5',
    desc: 'Спа-отель в горах с панорамным видом.',
    rooms: generateRooms(7200, 5),
  },
  {
    id: 6,
    title: 'Сити Центр',
    stars: 3,
    price: 3900,
    oldPrice: 4500,
    image: hotel6,
    address: 'Центральная площадь',
    desc: 'Идеально для деловых поездок.',
    rooms: generateRooms(3900, 6),
  },
  {
    id: 7,
    title: 'Лесная сказка',
    stars: 4,
    price: 4500,
    oldPrice: 5000,
    image: hotel7,
    address: 'Лесной массив',
    desc: 'Домики с камином и сауной.',
    rooms: generateRooms(4500, 7),
  },
  {
    id: 8,
    title: 'Бизнес Отель',
    stars: 5,
    price: 6500,
    oldPrice: 7000,
    image: hotel9,
    address: 'Деловой квартал',
    desc: 'Конференц-залы и номера люкс.',
    rooms: generateRooms(6500, 8),
  },
  {
    id: 9,
    title: 'Райский уголок',
    stars: 4,
    price: 5400,
    oldPrice: 6000,
    image: hotel8,
    address: 'Улица Шишкина',
    desc: 'Уютный отель с отличным расположением.',
    rooms: generateRooms(5400, 9),
  },
  {
    id: 10,
    title: 'Солнечный',
    stars: 3,
    price: 3100,
    oldPrice: 3500,
    image: hotel10,
    address: 'Солнечная ул., 8',
    desc: 'Бюджетный вариант с завтраком.',
    rooms: generateRooms(3100, 10),
  },
];
