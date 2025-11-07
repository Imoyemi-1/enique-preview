import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay, FreeMode } from 'swiper/modules';
import { CiHeart } from 'react-icons/ci';

const Slider = () => {
  return (
    <Swiper
      modules={[Autoplay, FreeMode]}
      slidesPerView='auto'
      spaceBetween={40}
      loop={true}
      freeMode={true}
      allowTouchMove={false}
      simulateTouch={false}
      speed={3000}
      autoplay={{
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      }}
      className='logo-swiper h-full  items-center'
    >
      {Array.from({ length: 20 }).map((_, index) => (
        <SwiperSlide
          className='w-auto! max-w-fit h-full flex! items-center!'
          key={index}
        >
          <div className='flex items-center gap-2  text-[rgb(59,50,100)]'>
            <p className='text-xl'>Euniqueslaysyou</p>
            <CiHeart className='w-5 h-5' />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
