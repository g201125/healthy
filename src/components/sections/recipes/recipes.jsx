import { Eye, MessagesSquare } from 'lucide-react'
import Title from '../../../shared/ui/title'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

const items = [
  {
    id: 1,
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut',
    type: 'LUNCH',
    watchCount: 295,
    commentsCount: 12,
    date: '07 Jan 2016',
  },
  {
    id: 2,
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
    type: 'dinner',
    watchCount: 295,
    commentsCount: 12,
    date: '07 Jan 2016',
  },
  {
    id: 3,
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    type: 'sweets',
    watchCount: 295,
    commentsCount: 12,
    date: '07 Jan 2016',
  },
]

const Recipes = () => {
  return (
    <section className={`py-10`}>
      <div className={`container`}>
        <Title className={`mb-7.5`} bgTitle={`recipes`} text={`Recipes From Our Chefs`} />

        <div className={`flex justify-center gap-7.5`}>
          <Swiper className={`max-w-[540px]`}>
            {[1, 2, 3].map((slide, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`relative flex min-h-[510px] flex-col items-center rounded-xl bg-[url('/recipes/recipe.jpg')] bg-cover bg-center bg-no-repeat px-22.5 pt-15 text-center text-sm text-white`}
                >
                  <span
                    className={`mx-auto mb-16 flex w-fit items-center justify-center rounded-md bg-black/30 px-4 py-1 leading-[25px] font-bold uppercase`}
                  >
                    breakfast
                  </span>
                  <span className={`mb-[25px]`}>05 Jul 2016</span>
                  <p className={`mb-[45px] text-2xl`}>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                  <span className={`mb-15`}>Jason Keller</span>

                  <div className={`flex items-center justify-center gap-6 font-bold`}>
                    <div className={`flex items-center gap-3`}>
                      <Eye />
                      275
                    </div>
                    <div className={`flex items-center gap-3`}>
                      <MessagesSquare />
                      12
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className={`flex w-full flex-col gap-7.5`}>
            {items.map((item) => (
              <div
                className={`bg-dark-gray min-h-[150px] w-full rounded-md bg-cover bg-center bg-no-repeat p-7.5 pb-[25px] shadow-[0_2px_5px_0px_rgba(0,0,0,0.1)] ${item.id === 2 && 'bg-[url(recipes/item-bg.png)]'} `}
                key={item.id}
              >
                <p className={`mb-2.5 text-base leading-[30px]`}>{item.text}</p>
                <div className={`flex items-center justify-between gap-2`}>
                  <div className={`flex items-center gap-[15px]`}>
                    <div className={`rounded-md bg-black px-1.5 font-bold uppercase`}>{item.type}</div>
                    <div>{item.date}</div>
                  </div>

                  <div className={`flex items-center gap-[15px]`}>
                    <div className={`flex items-center gap-3`}>
                      <Eye />
                      {item.watchCount}
                    </div>
                    <div className={`flex items-center gap-3`}>
                      <MessagesSquare />
                      {item.commentsCount}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Recipes
