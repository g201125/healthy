import Title from '../../../shared/ui/title'

const items = [
  {
    id: 1,
    title: 'Pick meals',
    text: 'Choose your meals from our diverse weekly menu. Find gluten or dairy free, low carb & veggie options.',
  },
  {
    id: 2,
    title: 'Pick meals',
    text: 'Choose your meals from our diverse weekly menu. Find gluten or dairy free, low carb & veggie options.',
  },
  {
    id: 3,
    title: 'Pick meals',
    text: 'Choose your meals from our diverse weekly menu. Find gluten or dairy free, low carb & veggie options.',
  },
  {
    id: 4,
    title: 'Pick meals',
    text: 'Choose your meals from our diverse weekly menu. Find gluten or dairy free, low carb & veggie options.',
  },
]

const How = () => {
  return (
    <section>
      <div className="container">
        <Title className={`mb-15`} bgTitle={`Work`} text={`How It Works`} />

        <div className={`flex justify-between gap-7.5`}>
          {items.map((item) => (
            <div className={`bg-dark-gray hover:bg-primary group/item max-w-[255px] rounded-md p-6`} key={item.id}>
              <h3
                className={`before:bg-primary relative mb-6 pb-2.5 text-[22px] text-white group-hover/item:text-[#191919] before:absolute before:bottom-0 before:left-0 before:h-0.5 before:w-[56px] group-hover/item:before:bg-[#191919]`}
              >
                {item.title}
              </h3>
              <p className={`text-white/50 group-hover/item:text-[#191919]`}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default How
