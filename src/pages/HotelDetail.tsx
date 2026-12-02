import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Check,
  Calendar,
  Users,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { formatPrice } from '../utils/formatPrice';
import { Button } from '../components/ui/Button';
import { hotelsData } from '../data/hotels';
import { useBookingStore } from '../store/useBookingStore';
import toast from 'react-hot-toast';

const cssFilters = ['', 'grayscale', 'invert', 'hue-rotate-90', 'saturate-200'];

export default function HotelDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const hotel = hotelsData.find((h) => h.id === Number(id));

  const [filterIndex, setFilterIndex] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [checkInTime, setCheckInTime] = useState('15:00');
  const [guests, setGuests] = useState('2');
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);

  const [isBooking, setIsBooking] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [isTimeOpen, setIsTimeOpen] = useState(false);
  const [isGuestsOpen, setIsGuestsOpen] = useState(false);

  const checkInRef = useRef<HTMLInputElement>(null);
  const checkOutRef = useRef<HTMLInputElement>(null);

  const { addBooking } = useBookingStore();

  const today = new Date().toISOString().split('T')[0];

  const timeOptions = ['12:00', '14:00', '15:00', '16:00', '18:00', '20:00'];
  const guestOptions = [
    { value: '1', label: '1 гость' },
    { value: '2', label: '2 гостя' },
    { value: '3', label: '3 гостя' },
    { value: '4', label: '4 гостя' },
    { value: '5', label: '5 гостей' },
  ];

  useEffect(() => {
    const handleClick = () => {
      setIsTimeOpen(false);
      setIsGuestsOpen(false);
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  if (!hotel) {
    return (
      <div className="py-16 text-center">
        <p className="mb-4 text-lg text-gray-500">Отель не найден</p>
        <Link to="/hotels" className="text-brand hover:underline">
          Вернуться к списку отелей
        </Link>
      </div>
    );
  }

  const roomData = selectedRoom
    ? hotel.rooms.find((r) => r.id === selectedRoom)
    : null;
  const selectedGuestLabel = guestOptions.find(
    (g) => g.value === guests
  )?.label;

  const handleBook = () => {
    if (isBooking) return;

    if (!checkIn || !checkOut) {
      toast.error('Выберите даты заезда и выезда');
      return;
    }
    if (!selectedRoom) {
      toast.error('Выберите номер');
      return;
    }

    setIsBooking(true);

    setTimeout(() => {
      addBooking({
        id: `booking-${Date.now()}`,
        hotelId: hotel.id,
        hotelTitle: hotel.title,
        hotelImage: hotel.image,
        roomId: roomData!.id,
        roomTitle: roomData!.title,
        checkIn,
        checkOut,
        checkInTime,
        guests,
        price: roomData!.price,
      });

      toast.success('Отель успешно забронирован!');

      if ('Notification' in window && Notification.permission === 'granted') {
        if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
          navigator.serviceWorker.controller.postMessage({
            type: 'SHOW_NOTIFICATION',
            title: 'Бронирование подтверждено',
            body: `Удачи отдохнуть в отеле "${hotel.title}"!`
          });
        } else {
          new Notification('Бронирование подтверждено', {
            body: `Удачи отдохнуть в отеле "${hotel.title}"!`,
            icon: '/icon-192x192.png'
          });
        }
      }

      setIsBooking(false);
      setIsSuccess(true);
    }, 1000);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setCheckIn('');
    setCheckOut('');
    setSelectedRoom(null);
  };

  return (
    <div
      className="w-full max-w-full space-y-8 pb-10 overflow-x-hidden"
      style={{ overflowAnchor: 'none' }}
    >
      <Breadcrumbs
        paths={[{ name: 'Отели', link: '/hotels' }, { name: hotel.title }]}
      />

      <div className="grid gap-8 lg:grid-cols-12 w-full">
        <div className="lg:col-span-7 flex flex-col gap-2 w-full min-w-0">
          <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden rounded-2xl group">
            <img
              src={hotel.image}
              alt={hotel.title}
              className={`h-full w-full object-cover transition-all duration-300 ${cssFilters[filterIndex]}`}
            />
            <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                onClick={() =>
                  setFilterIndex(
                    (p) => (p - 1 + cssFilters.length) % cssFilters.length
                  )
                }
                className="rounded-full bg-white/80 p-2 hover:bg-white"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() =>
                  setFilterIndex((p) => (p + 1) % cssFilters.length)
                }
                className="rounded-full bg-white/80 p-2 hover:bg-white"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-2 w-full">
            {cssFilters.map((filter, i) => (
              <div
                key={i}
                onClick={() => setFilterIndex(i)}
                className={`h-16 w-full min-w-0 rounded-lg overflow-hidden cursor-pointer border-2 transition ${filterIndex === i ? 'border-brand' : 'border-transparent'}`}
              >
                <img
                  src={hotel.image}
                  alt=""
                  className={`h-full w-full object-cover ${filter}`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-start w-full min-w-0">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <h1 className="text-3xl font-bold">{hotel.title}</h1>
            <div className="flex text-yellow-400">
              {Array.from({ length: hotel.stars }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>
          </div>
          <p className="text-gray-500 flex items-center gap-1 mb-6">
            <MapPin size={16} /> {hotel.address}
          </p>
          <div className="bg-gray-50 rounded-2xl p-6 mb-6 w-full">
            <h2 className="text-lg font-bold mb-2">Цена за сутки</h2>
            <div className="flex items-end gap-3 mb-4 flex-wrap">
              <span className="text-3xl font-extrabold text-brand">
                {formatPrice(hotel.price)}
              </span>
              {hotel.oldPrice && (
                <span className="text-sm text-gray-400 line-through mb-1">
                  {formatPrice(hotel.oldPrice)}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Включен завтрак и бесплатный Wi-Fi. Бесплатная отмена за 24 часа
              до заезда.
            </p>
            <a
              href="#booking"
              className="block w-full text-center rounded-xl bg-brand py-3 font-medium text-white transition hover:bg-red-600"
            >
              Перейти к бронированию
            </a>
          </div>
          <div className="w-full">
            <h2 className="text-xl font-bold mb-3">Об отеле</h2>
            <p className="text-gray-700 leading-relaxed break-words">
              {hotel.desc}
            </p>
          </div>
        </div>
      </div>

      <div
        id="booking"
        className="grid gap-8 lg:grid-cols-12 pt-8 border-t w-full"
      >
        <div className="lg:col-span-8 space-y-6 w-full min-w-0">
          <h2 className="text-2xl font-bold mb-4">Доступные номера</h2>
          <div className="space-y-4 w-full">
            {hotel.rooms.map((room) => (
              <div
                key={room.id}
                onClick={() => setSelectedRoom(room.id)}
                className={`flex flex-col sm:flex-row gap-4 rounded-2xl border p-4 cursor-pointer transition w-full min-w-0 ${selectedRoom === room.id ? 'border-brand bg-red-50 shadow-sm' : 'bg-white hover:border-gray-300'}`}
              >
                <img
                  src={room.image}
                  alt="Номер"
                  className="w-full sm:w-48 h-40 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between w-full min-w-0">
                  <div>
                    <h3 className="text-lg font-bold">{room.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      2 спальных места, 2 основных
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-600">
                      <span className="bg-gray-100 px-2 py-1 rounded">
                        Wi-Fi
                      </span>
                      <span className="bg-gray-100 px-2 py-1 rounded">
                        Завтрак
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-end justify-between w-full">
                    <div>
                      <div className="font-bold text-brand text-xl">
                        {formatPrice(room.price)}
                      </div>
                      <div className="text-xs text-gray-400">за 1 сутки</div>
                    </div>
                    <div
                      className={`rounded-full p-1.5 shrink-0 ${selectedRoom === room.id ? 'bg-brand text-white' : 'border border-gray-300 text-transparent'}`}
                    >
                      <Check size={18} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 w-full min-w-0">
          <div className="lg:sticky lg:top-24 rounded-2xl border bg-white p-6 shadow-sm w-full overflow-hidden">
            {isSuccess ? (
              <div className="text-center py-6 animate-in zoom-in-95 duration-300 w-full">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle2 size={32} className="text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Успешно забронировано!
                </h2>
                <p className="text-gray-500 mb-6">
                  Ждем вас в отеле "{hotel.title}".
                </p>

                <div className="bg-gray-50 rounded-xl p-4 text-left mb-6 space-y-2 text-sm border w-full">
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-500">Номер:</span>{' '}
                    <span className="font-medium text-right">
                      {roomData?.title}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-500">Даты:</span>{' '}
                    <span className="font-medium text-right">
                      {checkIn} - {checkOut}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-500">Заезд:</span>{' '}
                    <span className="font-medium text-right">
                      в {checkInTime}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-500">Гостей:</span>{' '}
                    <span className="font-medium text-right">
                      {selectedGuestLabel}
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-2 mt-2 gap-2">
                    <span className="text-gray-500">Сумма:</span>{' '}
                    <span className="font-bold text-brand text-right">
                      {roomData ? formatPrice(roomData.price) : ''}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 w-full">
                  <Button onClick={handleReset} className="w-full py-3">
                    Забронировать ещё
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => nav('/hotels')}
                    className="w-full py-3"
                  >
                    Посмотреть брони
                  </Button>
                </div>
              </div>
            ) : (
              <div className="w-full">
                <h2 className="text-xl font-bold mb-4">Бронирование</h2>
                <div className="space-y-4 w-full">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Заезд
                    </label>
                    <div className="flex gap-2 relative z-20 w-full">
                      <div
                        onClick={() => {
                          if (checkInRef.current) {
                            checkInRef.current.showPicker();
                          }
                        }}
                        className="relative flex flex-1 items-center rounded-xl border-2 border-gray-100 bg-gray-50 p-2.5 cursor-pointer hover:border-brand transition-colors min-w-0"
                      >
                        <Calendar
                          size={18}
                          className="text-gray-500 mr-2 shrink-0"
                        />
                        <input
                          ref={checkInRef}
                          type="date"
                          min={today}
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full bg-transparent outline-none pointer-events-none text-sm text-gray-900 font-medium"
                        />
                      </div>
                      <div className="relative w-[100px] shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsTimeOpen(!isTimeOpen);
                            setIsGuestsOpen(false);
                          }}
                          className="flex w-full h-full items-center justify-between rounded-xl border-2 border-gray-100 bg-gray-50 p-2.5 hover:border-brand transition-colors text-sm font-medium"
                        >
                          <div className="flex items-center gap-1.5">
                            <Clock size={16} className="text-gray-500" />
                            {checkInTime}
                          </div>
                          <ChevronRight
                            size={14}
                            className={`text-gray-500 transition-transform ${isTimeOpen ? '-rotate-90' : 'rotate-90'}`}
                          />
                        </button>
                        {isTimeOpen && (
                          <div className="absolute top-full right-0 mt-1 w-full rounded-xl border bg-white py-1 shadow-lg overflow-hidden z-50">
                            {timeOptions.map((t) => (
                              <div
                                key={t}
                                onClick={() => {
                                  setCheckInTime(t);
                                  setIsTimeOpen(false);
                                }}
                                className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 transition-colors ${checkInTime === t ? 'font-bold text-brand bg-red-50' : ''}`}
                              >
                                {t}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Выезд (до 12:00)
                    </label>
                    <div
                      onClick={() => {
                        if (checkOutRef.current) {
                          checkOutRef.current.showPicker();
                        }
                      }}
                      className="relative flex items-center rounded-xl border-2 border-gray-100 bg-gray-50 p-2.5 cursor-pointer hover:border-brand transition-colors w-full"
                    >
                      <Calendar
                        size={18}
                        className="text-gray-500 mr-2 shrink-0"
                      />
                      <input
                        ref={checkOutRef}
                        type="date"
                        min={checkIn || today}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full bg-transparent outline-none pointer-events-none text-sm text-gray-900 font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Гостей
                    </label>
                    <div className="relative z-10 w-full">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsGuestsOpen(!isGuestsOpen);
                          setIsTimeOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-xl border-2 border-gray-100 bg-gray-50 p-2.5 hover:border-brand transition-colors text-sm font-medium"
                      >
                        <div className="flex items-center gap-2">
                          <Users size={18} className="text-gray-500" />
                          {selectedGuestLabel}
                        </div>
                        <ChevronRight
                          size={16}
                          className={`text-gray-500 transition-transform ${isGuestsOpen ? '-rotate-90' : 'rotate-90'}`}
                        />
                      </button>
                      {isGuestsOpen && (
                        <div className="absolute top-full left-0 right-0 mt-1 rounded-xl border bg-white py-1 shadow-lg overflow-hidden z-50">
                          {guestOptions.map((g) => (
                            <div
                              key={g.value}
                              onClick={() => {
                                setGuests(g.value);
                                setIsGuestsOpen(false);
                              }}
                              className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 transition-colors ${guests === g.value ? 'font-bold text-brand bg-red-50' : ''}`}
                            >
                              {g.label}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 w-full">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-medium">Итого:</span>
                      <span className="text-2xl font-bold text-brand">
                        {roomData ? formatPrice(roomData.price) : '—'}
                      </span>
                    </div>
                    <Button
                      onClick={handleBook}
                      className={`w-full py-3 text-lg ${isBooking ? 'bg-gray-400 cursor-not-allowed hover:bg-gray-400' : ''}`}
                      disabled={isBooking}
                    >
                      {isBooking ? 'Бронирование...' : 'Забронировать'}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}