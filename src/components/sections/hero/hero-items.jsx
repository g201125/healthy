const items = [
  {
    id: 1,
    img: '/hero/icons/time.svg',
    title: 'Today 10:00 am - 7:00 pm',
    text: 'Working hours',
  },
  {
    id: 2,
    img: '/hero/icons/address.svg',
    title: 'Velyka Vasylkivska 100',
    text: 'Get Directions',
  },
  {
    id: 3,
    img: '/hero/icons/phone.svg',
    title: '+38 (063)833 24 15',
    text: 'Call Online',
  },
]

const HeroItems = () => {
  return (
    <div className={`flex mb-[160px] justify-center gap-22.5`}>
      {items.map((item) => (
        <div className={`flex flex-col items-center justify-center gap-2`} key={item.img}>
          <img className={`size-6.5`} src={item.img} alt={item.text} />
          <p className={`text-white`}>{item.title}</p>
          <p className={`text-sm`}>{item.text}</p>
        </div>
      ))}
    </div>
  )
}

export default HeroItems
