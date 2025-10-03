const Title = ({ className, bgTitle, text }) => {
  return (
    <h3
      className={`before:bg-primary relative z-10 flex min-h-[150px] items-center justify-center text-center text-[30px] leading-2 tracking-wide text-[#d9d9d9] before:absolute before:bottom-0 before:left-1/2 before:h-0.5 before:w-[60px] before:-translate-x-1/2 ${className}`}
    >
      <span
        className={`text-mute absolute top-1/2 left-1/2 -z-1 -translate-x-1/2 -translate-y-1/2 text-[100px] leading-1.5 font-bold tracking-wide uppercase`}
      >
        {bgTitle}
      </span>
      {text}
    </h3>
  )
}

export default Title
