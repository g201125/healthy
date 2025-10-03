const GreenBtn = ({ className, text }) => {
  return (
    <button
      className={`bg-custom-green text-background block cursor-pointer rounded-[43px] font-bold duration-300 hover:scale-105 ${className}`}
      type={'button'}
    >
      {text}
    </button>
  )
}

export default GreenBtn
