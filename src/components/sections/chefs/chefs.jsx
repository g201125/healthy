import React from 'react'
import Title from '../../../shared/ui/title'

const items = [
  {
    id: 1,
    name: 'Gregory Flores',
    prof: 'Chef of the cold',
    avatar: '/chefs/a-1.jpg',
    images: ['/chefs/1.jpg', '/chefs/2.jpg', '/chefs/3.jpg'],
  },
  {
    id: 2,
    name: 'Annette Cooper',
    prof: 'Chef of the hot',
    avatar: '/chefs/a-2.jpg',
    images: ['/chefs/4.jpg', '/chefs/5.jpg', '/chefs/6.jpg'],
  },
  {
    id: 3,
    name: 'Greg Fox',
    prof: 'Сhef macro kitchen',
    avatar: '/chefs/a-3.jpg',
    images: ['/chefs/7.jpg', '/chefs/8.jpg', '/chefs/9.jpg'],
  },
]

const Chefs = () => {
  return (
    <section>
      <div className="container">
        <Title className={`mb-10`} bgTitle={`CHEFS`} text={`This month's chefs`} />

        <div className={`flex gap-7.5`}>
          {items.map((item) => (
            <div className={`max-w-[350px]`} key={item.id}>
              <div className={`flex items-center gap-6 mb-6`}>
                <img className={`rounded-full`} src={item.avatar} alt="Avatar" />
                <div className={`grid gap-2`}>
                  <h3 className={`text-lg text-white`}>{item.name}</h3>
                  <span>{item.prof}</span>
                </div>
              </div>
              <div className={`flex justify-between gap-7.5`}>
                {item.images.map((img) => (
                  <img key={img} src={img} alt="Картинка" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Chefs
