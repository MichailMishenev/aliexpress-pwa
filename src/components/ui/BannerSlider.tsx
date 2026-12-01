import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';

import banner1 from '../../assets/banner1.png';
import banner2 from '../../assets/banner2.png';
import banner3 from '../../assets/banner3.png';

const slides = [
  { id: 1, image: banner1, alt: 'Xiaomi и Poco', link: '/product/2' },
  { id: 2, image: banner2, alt: '11.11 для геймеров', link: '/product/4' },
  { id: 3, image: banner3, alt: 'Гаджеты Honor', link: '/product/6' },
];

export function BannerSlider() {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gray-100">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <Link to={slide.link} className="block w-full cursor-pointer">
              <img
                src={slide.image}
                alt={slide.alt}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="pointer-events-none h-auto w-full object-contain select-none"
              />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
