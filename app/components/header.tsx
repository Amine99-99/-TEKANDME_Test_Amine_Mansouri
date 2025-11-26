'use client'

import React from 'react'
import Link from 'next/link'



const Header=()=>{
    return(
        <main className=' bg-white relative flex justify-center items-center gap-[8px]'>
          
                <Link className='  absolute top-[19px] left-[74px] uppercase w-[65px] h-[15px] font-[PP Eiko] font-thin text-[12px] leading-[15px] text-center text-[#000000] ' href='/projects/projects'>Projects</Link>
                <Link className='  absolute top-[19px] left-[182px] uppercase w-[64px] h-[15px] font-[PP Eiko] font-thin text-[12px] leading-[15px] text-center text-[#000000]' href='/'>L'Univers</Link>
                <Link className=' absolute top-[17px] left-[708px] esquise ' href='/</li>'>Exquisse</Link>
                   <Link className='  absolute top-[19px] left-[1152px] uppercase w-[50px] h-[15px] font-[PP Eiko] font-thin text-[12px] leading-[15px] text-center text-[#000000] ' href='/'>Presse</Link>
                    <Link  className='  absolute top-[19px] left-[1254px] uppercase w-[70px] h-[15px] font-[PP Eiko] font-thin text-[12px] leading-[15px] text-center text-[#000000] ' href='/'>Carriere</Link>
                     <Link className=' absolute top-[19px] left-[1379px] uppercase w-[61px] h-[15px] font-[PP Eiko] font-thin text-[12px] leading-[15px] text-center text-[#000000] ' href='/'>Contact</Link>
           

        </main>
    )
}
export default Header