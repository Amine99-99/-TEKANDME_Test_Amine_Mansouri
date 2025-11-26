'use client'

import React ,{useState} from 'react'

const MobileHeader=()=>{

    const [toggle,setToggle] = useState(false)

    const toggled=()=>{
        setToggle((prev)=>!prev)
    }

    return(
        <main>
            <div className='absolute top-[34.52px] left-[30px] w-[80px] h-[37.66px] esquise_m '><h2>Exquisse</h2></div>
            <button className='w-[39px] h-[15px] absolute top-[36.69px]  left-[371px] font-[PP Eiko] font-thin text-[12px] leading-[15px] tracking-[0] text-right uppercase'>Menu</button>
        </main>
    )

}
export default MobileHeader