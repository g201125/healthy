import { AlignJustify } from 'lucide-react'
import { XIcon } from 'lucide-react'

export function HeaderBurger({ onClick, open }) {
  return (
    <button className={`relative z-10 hidden cursor-pointer max-[525px]:block`} onClick={() => onClick(!open)}>
      {open && <XIcon className={`size-8 text-red-500`} />}
      {!open && <AlignJustify className={`size-8 text-white`} />}
    </button>
  )
}
