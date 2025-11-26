'use client'


import React from 'react'
import ContentComponent from './component_content'

const Footer=()=>{
    return(
        <main className='w-[100vw] h-[112px]'>
            <ContentComponent content='2, boulevard de France 98000 Monaco' laying='absolute w-[195px] h-[32px]  left-[74px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000]' />
             <div className='w-[71px] h-[29px] absolute left-[726px]'>
                <ContentComponent content='Linkedin' laying='absolute w-[62px] h-[12px] top-1   font-[PP Eiko] font-thin text-[15px] text-center leading-[15px] text-[#000000]' />
            <ContentComponent content='Instagram' laying='absolute w-[71px] h-[12px] top-[20px]  font-[PP Eiko] font-thin text-[15px] text-center leading-[15px] text-[#000000]' />

             </div>
              <div className='w-[211px] h-[32px] absolute left-[1230px]'>
                
            <ContentComponent content='(+377) 37 70 31 36' laying='absolute text-right w-[211px] h-[12px] top-1  font-[PP Eiko] font-thin text-[15px] text-center leading-[15px] text-[#000000]' />
            <ContentComponent content='exquisse@menuiserie-rossi.mc' laying='absolute text-right w-[211px] h-[12px] top-[20px]  font-[PP Eiko] font-thin text-[15px] text-center leading-[15px] text-[#000000]' />

             </div>
            <ContentComponent  laying='absolute text-right w-[1370px] h-0 border-[0.5px] border-gray-400 top-[65px]  left-[74px] font-[PP Eiko] font-thin text-[15px] text-center leading-[15px]' />
        <ContentComponent  laying='absolute uppercase  top-[80px]  left-[74px] font-[PP Eiko] font-thin text-[10px] text-center leading-[15px]' content='2025©exquisse' />
        <ContentComponent  laying='absolute uppercase w-[112px] h-[12px] top-[80px]  left-[1329px] font-[PP Eiko] font-thin text-[10px] text-right leading-[15px]' content='Mentions légales' />

             
        </main>
    )
}
export default Footer