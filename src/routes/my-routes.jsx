import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from '../pages/home'
import About from '../pages/about.'
import Recipes from '../components/sections/recipes/recipes'
import Wrapper from '../components/layout/wrapper/wrapper'

const routes = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/about',
    element: <About />,
  },
  {
    path: '/contact',
    element: <Recipes />,
  },
]

const MyRoutes = () => {
  return (
    <Wrapper>
      <BrowserRouter>
        <Routes>
          {routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Routes>
      </BrowserRouter>
    </Wrapper>
  )
}

export default MyRoutes
