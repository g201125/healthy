import { useState } from 'react'
import { Rating } from 'react-simple-star-rating'
import GreenBtn from '../../../shared/ui/green-btn'
import Title from '../../../shared/ui/title'

const Dishes = () => {
  const [rating, setRating] = useState(0)

  const handleClick = (rate, i) => {
    const newRating = [0, 0, 0, 0, 0]
    newRating[i] = rate
    setRating(newRating)
  }

  return (
    <section>
      <div className="container">
        <Title className={`mb-15`} bgTitle={`DISHES`} text={`Dish Of The Day`} />

        <div className={`flex flex-wrap gap-7.5`}>
          {[1, 2, 3, 4, 5, 6].map((item, i) => (
            <div
              className={`bg-dark-gray max-w-[350px] rounded-md`}
              style={{
                boxShadow: '0px 2px 5px 0px rgba(0, 0, 0, 0.1)',
              }}
              key={i}
            >
              <img className={`rounded-t-md`} src={`/dishes/${i + 1}.jpg`} alt="Картинка еды" />
              <div className={`p-7.5`}>
                <div className={`mb-5`}>
                  <h3 className={`text-[32px] leading-[30px] text-[#D9D9D9]`}>Featured Meal</h3>
                  <p className={`text-xs text-[#A4A8B2]`}>Served with french fries + drink</p>
                </div>
                <p className={`mb-5 text-[13px] leading-4.5 tracking-[-0.2px] text-[#85878C]`}>
                  Choice of: Coke, Fanta, Sprite, Upgrade to large fries, Add whopper patty, Add Tender crisp patty and
                  more...
                </p>
                <div className={`flex items-center justify-between gap-2.5`}>
                  <Rating
                    onClick={handleClick}
                    fillColor={'#F9AD3D'}
                    emptyColor={'#4D4D4D'}
                    initialValue={rating}
                    size={24}
                    SVGstyle={{ display: 'inline' }}
                  />
                  <GreenBtn className={`h-[40px] bg-primary w-[100px] text-[10px]`} text={`ORDER`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Dishes
