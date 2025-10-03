import { useState } from 'react'
import Logo from '../../../shared/ui/logo'
import { HeaderBurger } from './header-burger'
import HeaderMenu from './header-menu'

const Header = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className={`fixed top-0 left-0 z-50 w-full border-b border-b-white/10 backdrop-blur-sm`}>
      <div className="container">
        <nav className={`flex h-[89px] items-center justify-between gap-5`}>
          <Logo />
          <HeaderMenu open={open} />

          <HeaderBurger onClick={setOpen} open={open} />
        </nav>
      </div>
    </header>
  )
}

export default Header
