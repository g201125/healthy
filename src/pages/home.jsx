import Chefs from '../components/sections/chefs/chefs'
import Dishes from '../components/sections/dishes/dishes'
import Hero from '../components/sections/hero/hero'
import How from '../components/sections/how/how'
import Recipes from '../components/sections/recipes/recipes'
import Social from '../components/sections/social/social'

const Home = () => {
  return (
    <>
      <Hero />
      <How />
      <Dishes />
      <Chefs />
      <Recipes />
      <Social />
    </>
  )
}

export default Home
