'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import projects from '../../components/data_center'



const Projects=()=>{
    return(
        <main>
            {projects.map((project)=><div key={project.id}>
                <Link className={project.style} href={`/projects/${project.id}`}><Image width={project.width} height={project.height} src={project.image_1} alt={project.title} /></Link>

            </div>)}
        </main>
    )
}
export default Projects