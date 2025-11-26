'use client'

import React from 'react'

interface ContentProps {
  content?: string
  laying?:string,
  className?:string
}

const ContentComponent: React.FC<ContentProps> = ({ content,laying,className}) => {
    return (
        <main className={laying}>
            <p>{content}</p>
        </main>
    )
}

export default ContentComponent