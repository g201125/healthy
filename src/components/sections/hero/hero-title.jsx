export const HeroTitle = () => {
  return (
    <div className={`flex flex-col gap-5 pt-20 text-center mb-10`}>
      <h1 className={`text-7xl font-light tracking-wider text-balance text-white capitalize`}>
        Your <span className={`font-bold`}>favourite food</span> delivered{' '}
        <span className={`font-bold`}>hot & fresh</span>
      </h1>
      <p className={`mx-auto max-w-[595px]`}>
        HEALTHY SWITCHER chefs do all the prep work, like peeling, chopping & marinating, so you can cook a fresh
        homemade dinner in just 15 minutes.
      </p>
    </div>
  )
}
