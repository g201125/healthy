import { AlignJustify } from 'lucide-react'
import { menuItems } from './constants'

export default function HeaderMenu({ open }) {
  return (
    <ul
      className={`absolute top-0 right-0 flex h-screen items-center gap-10 transition-all duration-300 max-[580px]:gap-5 max-[525px]:w-1/2 max-[525px]:flex-col max-[525px]:justify-center max-[525px]:bg-zinc-800 min-[525px]:static ${open && 'right-[-100%]'}`}
    >
      {menuItems.map((item) => (
        <li key={item.text}>
          <a className={`${item.isActive && 'text-primary'}`} href={item.href}>
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  )
}
