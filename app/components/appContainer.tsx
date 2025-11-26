'use client'

import React, { useState, useEffect } from 'react'
import Header from "./header";
import MobileHeader from './mobile_header';

export default function AppContainer({
  children,
}: Readonly<{ children: React.ReactNode }>) {

   const [innerWidth,setInnerWidth] = useState<number>(
    typeof window !=='undefined' ? window.innerWidth : 0
  )

  useEffect(() => {
    const handleResize = () => {
      setInnerWidth(window.innerWidth)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

 
  const HeaderComponent = innerWidth <= 768 ? MobileHeader : Header

  return (
    <main className="w-[100vw] relative h-[100vh]">
      <header className="fixed top-0 bg-white z-30 left-0 w-[100vw] h-[107px] xl:h-[50px]">
        <HeaderComponent />
      </header>

      <main className="w-[100vw]">
        {children}
      </main>
    </main>
  )
}
