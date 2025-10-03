import 'swiper/css'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const items = [
  {
    id: 1,
    src: '/hero/slider/1.jpg',
  },
  {
    id: 2,
    src: '/hero/slider/2.jpg',
  },
  {
    id: 3,
    src: '/hero/slider/1.jpg',
  },
  {
    id: 4,
    src: '/hero/slider/2.jpg',
  },
]

const CustomSlider = () => {
  return (
    <div className={`relative`}>
      <Swiper
        className={`mx-auto max-w-[734px]`}
        spaceBetween={34}
        slidesPerView={2}
        loop
        modules={[Navigation]}
        navigation={{
          nextEl: '.next',
          prevEl: '.prev',
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id}>
            <img src={item.src} alt="Картинка" />
          </SwiperSlide>
        ))}
      </Swiper>

      {[1, 2].map((item, index) => (
        <button
          className={`${index === 0 ? 'next right-[65px]' : 'prev left-[65px]'} border-mute hover:border-primary absolute top-1/2 right-[65px] z-50 flex size-15 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[2px] duration-300`}
          key={index}
        >
          <img className={`${index === 1 && 'rotate-180'}`} src="/hero/icons/arrow.svg" alt="Стрелка" />
        </button>
      ))}
    </div>
  )
}

export default CustomSlider
