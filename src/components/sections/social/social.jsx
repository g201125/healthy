import Title from '../../../shared/ui/title'

const Social = () => {
  return (
    <section className={`py-10`}>
      <div className="container">
        <Title className={`mb-7.5`} bgTitle={`Social`} text={`We in Social`} />

        <div className={`flex justify-center gap-7.5`}>
          {/* Card */}
          <div className={`bg-dark-gray w-full max-w-[350px] rounded-md`}>
            {/* Header */}
            <div className={`border-b-mute flex w-full items-center justify-between border-b p-[25px]`}>
              <div className={`flex items-center gap-5`}>
                <div className={`border-mute flex size-10 items-center justify-center rounded-full border-2`}>
                  <img src="/social/twitter.svg" alt="Twitter" />
                </div>
                Twitter
              </div>

              <button
                className={`border-mute hover:bg-primary hover:text-background h-10 rounded-full border-2 px-4.5 text-center text-xs font-bold tracking-widest duration-300`}
                type={'button'}
              >
                FOLLOW US
              </button>
            </div>
            {/* Main */}
            <div className={`flex flex-col gap-2.5 py-5 pr-[15px] pl-7.5 text-sm`}>
              <div className={`max-h-[160px] overflow-y-auto`}>
                <span className={`text-ligt-gray leading-[30px]`}>24 Jun at 16:20 pm</span>
                <p className={`leading-[30px] text-white/70`}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut Lorem
                  ipsum dolor sit amet, consectetur adipiscing
                </p>
              </div>
              <span className={`text-primary`}>@DennisFerguson</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Social
