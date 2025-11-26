'use client'


import React from 'react'
interface StyleType{
     backgroundImage:string,
     backgroundRepeat:string,
     backgroundPosition:string,
     backgroundSize:string

}

interface ContentProp {
  style?:StyleType,
  tail?:string,
  className?:string
}

const TopUniver:React.FC<ContentProp>=({style,tail,className})=>{
    return(
        <main style={
            style
 
  }
   className={tail}
  >
   

        </main>
    )
}
export default TopUniver