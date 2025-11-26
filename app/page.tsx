'use client'
import React,{useState,useEffect} from 'react'
import Image from "next/image";

import ContentComponent from './components/component_content';
import TopUniver from './univers/top_landing';
import Footer from './components/footer';

const content_1="Exquisse est un atelier de design d'intérieur et de création artisanale, basé sur Monaco. Créé et établi par Florent Boiselle, cet atelier est spécialisé dans le design international de projets exclusifs résidentiels et d'hôtellerie haut de gamme. Installés entre Cannes et Monaco, les designers d'espace Arnaud et Elena façonnent des intérieurs sur mesure, pensés comme des lieux de vie d’exception, porteurs d’émotion et d’intention."
const content_2="Chaque projet Exquisse est une histoire sur mesure et conçu en fonction de celui qui la raconte. Nous ne travaillons ni à partir d’un style figé, ni d’un catalogue : nous partons de vous. De votre manière d’habiter, de vos émotions, de votre vision."
const content_3="Notre expertise associe le regard du designer, la main de l’artisan, la rigueur de l’architecte et la finesse du détail. Tous les éléments sont dessinés et fabriqués en interne, dans notre atelier issu de la Menuiserie Rossi, maison monégasque de référence depuis 1936."
const content_4="Parce que nous venons d’un monde d’artisans, nous avons appris que la beauté naît de la relation entre les personnes. C’est pourquoi chaque projet que nous signons est le fruit d’un lien de confiance, d’une écoute sincère, et d’une volonté partagée de créer quelque chose d’unique."
const content_5 ="Notre ADN est artisanal. Issus de la Menuiserie Rossi, présente à Monaco depuis plus de 70 ans, nous avons conservé ce qui en fait la force : l’amour du geste juste, la qualité du fait-main, et la capacité à fabriquer ce que nous concevons. Cela réduit les intermédiaires, renforce notre maîtrise, et garantit des réalisations à la hauteur de vos attentes."
const content_6="Issus d’un environnement où la transmission, le geste et la mémoire sont essentiels, nous avons à cœur d’écouter vos histoires, vos inspirations, vos souvenirs. Qu’il s’agisse d’un lieu, d’un objet de famille ou d’une émotion précise, nous intégrerons cette dimension personnelle dans le projet pour concevoir un lieu qui vous ressemble profondément."

const content_7="Chez Exquisse, nous croyons que chaque espace doit raconter une histoire : nous intégrons votre vécu dans notre processus de création pour donner naissance à un lieu unique et subtilement intrinsèque à vous-même."


export default function Home() {
    

  return (
    
      <main  className=' border-4 border-white bg-black w-[100vw] h-[100vh]'>
        <TopUniver className='main_page' style={{
              backgroundImage: "url('/univers/landing.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "1535px 760px",
        }} tail='w-full h-full picture_1'/>
         <TopUniver style={{
              backgroundImage: "url('/univers/second_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "425px 476px",
        }} tail='absolute top-[807px] left-[536px] w-[425px] h-[476px] picture_2'/>
         <TopUniver style={{
              backgroundImage: "url('/univers/third_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "425px 251px",
        }} tail='absolute top-[807px] left-[1020px] w-[425px] h-[251px] picture_3'/>
        <TopUniver style={{
              backgroundImage: "url('/univers/fourth_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "462px 423px",
        }} tail='absolute top-[1385px] left-[74px] w-[462px] h-[423px] picture_4'/>
          <TopUniver style={{
              backgroundImage: "url('/univers/fifth_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "425px 231px",
        }} tail='absolute top-[1385px] left-[1020px] w-[425px] h-[231px] picture_5'/>
         <TopUniver style={{
              backgroundImage: "url('/univers/sixth_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "425px 476px",
        }} tail='absolute top-[1912px] left-[536px] w-[425px] h-[476px] picture_6'/>
          <TopUniver style={{
              backgroundImage: "url('/univers/seventh_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "425px 251px",
        }} tail='absolute top-[1912px] left-[1020px] w-[425px] h-[251px] picture_7'/>
        <TopUniver style={{
              backgroundImage: "url('/univers/nineth_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "332px 368px",
        }} tail='absolute top-[3503px] left-[396px] w-[332px] h-[368px] picture_8'/>
         <TopUniver style={{
              backgroundImage: "url('/univers/tenth_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "773px 368px",
        }} tail='absolute top-[3503px] left-[749px] w-[773px] h-[368px] picture_9'/>
           <TopUniver style={{
              backgroundImage: "url('/univers/third_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "329px 305px",
        }} tail='absolute top-[3980px] left-[74px] w-[329px] h-[305px] picture_10'/>
         <TopUniver style={{
              backgroundImage: "url('/univers/eleventh_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "329px 305px",
        }} tail='absolute top-[3980px] left-[424px] w-[329px] h-[305px] picture_11'/>
         <TopUniver style={{
              backgroundImage: "url('/univers/thirteenth_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "1526px 750px",
        }} tail='absolute top-[2723px] left-[-4px] w-[1526px] h-[750px] picture_12'/>
            <TopUniver style={{
              backgroundImage: "url('/univers/twelfth_image.png')",
                backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "488px 401px",
        }} tail='absolute top-[3000px] left-[960px] w-[488px] h-[401px] picture_13'/>
         <ContentComponent laying='w-[429px] h-[151px] absolute top-[807px] left-[74px] font-helvetica font-light text-[15px] leading-[20px] text-[#000000] cont_1' content={content_1} />
        <ContentComponent laying='w-[340px] h-[97px] absolute top-[1385px] left-[609px] font-helvetica font-light text-[15px] leading-[20px] text-[#000000] cont_2'  content={content_2} />
         <ContentComponent laying='w-[362px] h-[97px] absolute top-[1913px] left-[74px] font-helvetica font-light text-[15px] leading-[20px] text-[#000000] cont_3' content={content_3} />
         <ContentComponent laying='w-[253px] h-[152px] absolute top-[3503px] left-[74px] font-helvetica font-light text-[15px] leading-[20px] text-[#000000] cont_4' content={content_4} />
          <ContentComponent laying='w-[491px] h-[81px] absolute top-[3980px] left-[826px] font-helvetica font-light text-[15px] leading-[20px] text-[#000000] cont_5' content={content_5} />
          <ContentComponent laying='w-[494px] h-[82px] absolute top-[3085px] left-[70px] font-helvetica font-light text-[15px] leading-[20px] text-[#FFFFFF] cont_6' content={content_6} />
          <ContentComponent laying='w-[289px] font-bold h-[24px] absolute top-[2527px] left-[615px] font-[PP Eiko] font-medium text-[20px] leading-[30px] uppercase  text-[#000000] cont_8' content='Une Approche Humaine' />
          <ContentComponent laying='w-[183px]  h-[10px] absolute top-[2559px] left-[665px] font-[PP Eiko] font-light italic text-[12px] tracking-normal
 leading-[12px]   text-[#000000]' content='L’émotion au cœur de la création' />
           <ContentComponent laying='w-[731px] h-[32px] absolute top-[2593px] left-[393px] text-center font-helvetica font-light text-[15px] leading-[20px] text-[#000000] cont_7' content={content_7} />



        
        
      
         <ContentComponent laying='absolute  w-[720px] h-[25px] top-[340px]  left-[420px] font-[PP Eiko] font-medium text-[20px] leading-[30px] text-[#FFFFFF] uppercase cont_9' content='Une alliance entre tradition et excellence artisanale'/>
        <ContentComponent laying='absolute w-[55px] h-[9px] top-[375px] left-[710px] font-[PP Eiko Italic] font-light italic text-[15px] leading-[12px] text-[#FFFFFF] cont_10' content="L'univers"/>
        <ContentComponent laying=' absolute w-[1370px] h-0 border-[0.5px] top-[673px] left-[74px] bg-[#FFFFFF] cont_line'/>
        <ContentComponent laying='absolute w-[126px] h-[12px] top-[694px] left-[694px]  font-[PP Eiko] font-medium text-[15px] leading-[15px] uppercase text-right text-[#FFFFFF]cont_11' content='SCROLL DOWN'/>
       
         <ContentComponent laying='w-[16px] h-[16px] absolute top-[781px] left-[536px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000] cont_12' content='01' />
         <ContentComponent laying='w-[18px] h-[16px] absolute top-[781px] left-[1019px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000] cont_13' content='02' />
         <ContentComponent laying='w-[18px] h-[16px] absolute top-[1362px] left-[74px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000] cont_14' content='03' />
         <ContentComponent laying='w-[19px] h-[16px] absolute top-[1362px] left-[1019px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000] cont_15' content='04' />
         <ContentComponent laying='w-[18px] h-[16px] absolute top-[1889px] left-[536px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000] cont_16 ' content='05' />
         <ContentComponent laying='w-[19px] h-[16px] absolute top-[1889px] left-[1019px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000] cont_17' content='06' />
         <ContentComponent laying='w-[18px] h-[16px] absolute top-[3479px] left-[397px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000] cont_18' content='07' />
         <ContentComponent laying='w-[18px] h-[16px] absolute top-[3479px] left-[750px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000] cont_19' content='08' />
         <ContentComponent laying='w-[19px] h-[16px] absolute top-[3956px] left-[74px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000] cont_20' content='09' />
         <ContentComponent laying='w-[16px] h-[16px] absolute top-[3956px] left-[424px] font-[PP Eiko] font-thin text-[15px] leading-[20px] text-[#000000] cont_21' content='10' />

        <footer className='absolute top-[4405px]'>
            <Footer/>

          </footer>

      
       </main>
    
  );
}
