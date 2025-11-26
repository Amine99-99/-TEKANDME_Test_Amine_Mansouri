'use client'
import React,{useState,useEffect} from 'react'
import projects from '@/app/components/data_center'
import { useParams } from 'next/navigation'
import { ProjectType } from '@/app/components/data_center'
import Image from 'next/image'
const vector = '<'
const vector_2= '>'



const Project=()=>{

    const {id} = useParams()
    const next_id :number |undefined = id+1
    const project :ProjectType|undefined = projects.find((item)=>item.id===Number(id))
    const project_next :ProjectType|undefined  = projects.find((item)=>item.id===(Number(next_id)))
    console.log('project',project)
    const [idx,setIdx] = useState(project?.id)


   


    return(
        <main>
             <div><Image
    alt={project?.title}
    src={project?.image_1}
    width={0}
    height={0}
    sizes="100%"
    className={project?.style_img_1}
  /></div>
   <div><Image
    alt={project?.title}
    src={project?.image_2}
    width={0}
    height={0}
    sizes="100%"
    className={project?.style_img_2}
  /></div>
  <div><Image
    alt={project?.title}
    src={project?.image_3}
    width={0}
    height={0}
    sizes="100%"
    className={project?.style_img_3}
  /></div>
  <p className={project?.desc_style}>{project?.description}</p>
  <p className={project?.city_style}>{project?.city}</p>
  <button>
    <span className='w-[55px] absolute top-[661px] left-[74px] border-[1px] border-[#000000]'></span>
    <span className='w-[20px] h-[7px] absolute top-[649.3px] left-[66px]  opacity-100'>{vector}</span>
  </button>
  <p className=' absolute top-[661px] left-[1119px]'>{project_next?.title}</p>
  <button>
    <span className='w-[55px] absolute top-[661px] left-[1389px] border-[1px] border-[#000000]'></span>
    <span className='w-[20px] h-[7px] absolute top-[649.3px] left-[1429px]  opacity-100'>{vector_2}</span>
  </button>
        </main>
    )

}
export default Project