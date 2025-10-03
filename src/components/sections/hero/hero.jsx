import CustomSlider from '../../../shared/ui/custom-slider'
import GreenBtn from '../../../shared/ui/green-btn'
import Title from '../../../shared/ui/title'
import HeroItems from './hero-items'
import { HeroTitle } from './hero-title'

const Hero = () => {
  return (
    <section className={`min-h-svh bg-[url('/hero/hero-bg.png')] bg-cover bg-top bg-no-repeat py-22.5`}>
      <div className="container">
        <HeroTitle />
        <GreenBtn className={`mx-auto mb-[70px] px-14.5 py-6`} text={`Order Now`} />
        <HeroItems />

        <div className={`bg-dark-gray rounded-md pb-22.5`}>
          <Title className={`mb-4`} bgTitle={`About`} text={`The Basics Of Healthy Food`} />
          <p className={`mb-22.5 text-center max-w-[734px] mx-auto`}>
            In aliqua ea ullamco ad est ex non deserunt nulla. Consectetur sint ea aliquip aliquip consectetur voluptate
            est. Eu minim dolore laboris enim mollit voluptate irure esse aliquip.
          </p>
          <CustomSlider />
        </div>
      </div>
    </section>
  )
}

export default Hero
