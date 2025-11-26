'use client'

export interface ProjectType{
    id?:number,
    title?:string,
    description?:string,
    city?:string,
    image_1?:string,
    image_2?:string,
    image_3?:string,
    style?:string,
    width?:string,
    height?:string,
    style_img_1?:string,
    style_img_2?:string,
    style_img_3?:string,
    desc_style?:string,
    city_style?:string
}

const projects:ProjectType[]=[
    {
        id:1,
        title:'M&F Kitchen',
        description:"La composition, rigoureusement géométrique, articule la cuisine et la salle à manger autour d’un noyau sculptural de menuiserie : un filtre habité de niches, d’étagères et de vides soigneusement cadencés. Le chêne, au grain mat et velouté... Lire plus +",
        city:"Nice",
        image_1:"/projects/project_1/project_11.png",
        image_2:"/projects/project_1/project_12.png",
        image_3:"/projects/project_1/project_13.png",
        style:'w-[248px] h-[268px] absolute top-[213px] left-[74px]',
         width:'248',
        height:'268',
        style_img_1:'w-[633px] h-[339px] absolute top-[147px] left-[74px]',
        style_img_2:'w-[296px] h-[339px] absolute top-[147px] left-[760px]',
        style_img_3:'w-[335px] h-[339px] absolute top-[147px] left-[1109px]',
        desc_style:'w-[469px] h-[36px] absolute top-[510px] left-[74px] font-[Helvetica Neue] font-light italic text-[12px] leading-[15px] tracking-[0] text-black',
        city_style:'w-[25px] h-[12px] absolute top-[559px] left-[74px] font-[PP Eiko Italic] font-light text-[12px] leading-[15px] tracking-[0] capitalize text-[#817379]'


    },
    {
        id:2,
        title:'The Exotic Corridor',
        description:"Dans cet espace d’une précision presque joaillière, la lumière glisse le long de volumes élancés en albâtre lumineux, transportant la lumière aux courbes généreuses, révélant la sensualité des matières et des reflets du laiton martelé. Le bois nervur... Lire plus +",
        city:"Dubai",
        image_1:"/projects/project_2/project_21.png",
        image_2:"/projects/project_2/project_22.png",
        image_3:"/projects/project_2/project_23.png",
        style:'w-[267px] h-[266px] absolute top-[133px] left-[395px]',
         width:'267',
        height:'266',
        style_img_1:'w-[633px] h-[339px] absolute top-[147px] left-[74px]',
        style_img_2:'w-[296px] h-[339px] absolute top-[147px] left-[760px]',
        style_img_3:'w-[335px] h-[339px] absolute top-[147px] left-[1109px]',
        desc_style:'w-[469px] h-[36px] absolute top-[510px] left-[74px] font-[Helvetica Neue] font-light italic text-[12px] leading-[15px] tracking-[0] text-black',
        city_style:'w-[25px] h-[12px] absolute top-[559px] left-[74px] font-[PP Eiko Italic] font-light text-[12px] leading-[15px] tracking-[0] capitalize text-[#817379]'
    },
    {
        id:3,
        title:'The Japenese Break',
        description:"Dans cet écrin aux proportions mesurées, la lumière glisse sur les parois de bronze patiné, révélant un miroitement chaud et envoutant. Le soubassement en travertin rainuré, d’une stricte volupté, apporte une densité naturelle à la.. Lire plus +",
        city:"Singapour",
        image_1:"/projects/project_3/project_31.png",
        image_2:"/projects/project_3/project_32.png",
        image_3:"/projects/project_3/project_33.png",
        style:'w-[252px] h-[262px] absolute top-[213px] left-[736px]',
         width:'252',
        height:'262',
        style_img_1:'w-[633px] h-[339px] absolute top-[147px] left-[74px]',
        style_img_2:'w-[296px] h-[339px] absolute top-[147px] left-[760px]',
        style_img_3:'w-[335px] h-[339px] absolute top-[147px] left-[1109px]',
        desc_style:'w-[469px] h-[36px] absolute top-[510px] left-[74px] font-[Helvetica Neue] font-light italic text-[12px] leading-[15px] tracking-[0] text-black',
        city_style:'w-[25px] h-[12px] absolute top-[559px] left-[74px] font-[PP Eiko Italic] font-light text-[12px] leading-[15px] tracking-[0] capitalize text-[#817379]'
    },
    {
    },
    {
        id:4,
        title:'The Giraffe Lounge',
        description:"Dans cette alcôve feutrée, l’exotisme rencontre l’élégance Art Déco. Les murs, tendus d’un vert profond à motifs damassés, dialoguent avec le velours carmin d’une banquette enveloppante, sculptant un espace à la fois int... Lire plus +",
        city:"Kuwait",
        image_1:"/projects/project_4/project_41.png",
        image_2:"/projects/project_4/project_42.png",
        image_3:"/projects/project_4/project_43.png",
        style:'w-[383px] h-[410px] absolute top-[133px] left-[1061px]',
         width:'383',
        height:'410',
        style_img_1:'w-[633px] h-[339px] absolute top-[147px] left-[74px]',
        style_img_2:'w-[296px] h-[339px] absolute top-[147px] left-[760px]',
        style_img_3:'w-[335px] h-[339px] absolute top-[147px] left-[1109px]',
        desc_style:'w-[469px] h-[36px] absolute top-[510px] left-[74px] font-[Helvetica Neue] font-light italic text-[12px] leading-[15px] tracking-[0] text-black',
        city_style:'w-[25px] h-[12px] absolute top-[559px] left-[74px] font-[PP Eiko Italic] font-light text-[12px] leading-[15px] tracking-[0] capitalize text-[#817379]'
    },
    {
    },
    {
        id:5,
        title:'The C Bedroom',
        description:"Dans cette chambre, les façades lisses d’un vert sauge profond dialoguent avec la chaleur du chêne, dessinant un ensemble à la fois contemporain et apaisant. Le mobilier s’intègre à l’architecture... Lire plus +",
        city:'Beaulieu-sur-Mer',
        image_1:'/projects/project_5/project_51.png',
        image_2:'/projects/project_5/project_52.png',
        image_3:'/projects/project_5/project_53.png',
        style:'w-[383px] h-[390px] absolute top-[607px] left-[74px]',
        width:'383',
        height:'390',
        style_img_1:'w-[633px] h-[339px] absolute top-[147px] left-[74px]',
        style_img_2:'w-[296px] h-[339px] absolute top-[147px] left-[760px]',
        style_img_3:'w-[335px] h-[339px] absolute top-[147px] left-[1109px]',
        desc_style:'w-[469px] h-[36px] absolute top-[510px] left-[74px] font-[Helvetica Neue] font-light italic text-[12px] leading-[15px] tracking-[0] text-black',
        city_style:'w-[25px] h-[12px] absolute top-[559px] left-[74px] font-[PP Eiko Italic] font-light text-[12px] leading-[15px] tracking-[0] capitalize text-[#817379]'
    },
    {
     
        },
         {
        id:6,
        title:'Appartement Bella Vista - Chambre Maître',
        description:"Dans cette chambre baignée de lumière, le mobilier sur mesure, gainé de textile clair bordé de bois fumé, sculpte l’espace avec une précision millimétrée. La tête de lit, tendue d’un cuir bleu nuit traversé d’incrustations de laiton, évoqu... Lire plus +",
        city:'Monaco',
        image_1:'/projects/project_6/project_61.png',
        image_2:'/projects/project_6/project_62.png',
        image_3:'/projects/project_6/project_63.png',
        style:'w-[314px] h-[259px] absolute top-[652px] left-[530px]',
         width:'314',
        height:'259',
        style_img_1:'w-[633px] h-[339px] absolute top-[147px] left-[74px]',
        style_img_2:'w-[296px] h-[339px] absolute top-[147px] left-[760px]',
        style_img_3:'w-[335px] h-[339px] absolute top-[147px] left-[1109px]',
        desc_style:'w-[469px] h-[36px] absolute top-[510px] left-[74px] font-[Helvetica Neue] font-light italic text-[12px] leading-[15px] tracking-[0] text-black',
        city_style:'w-[25px] h-[12px] absolute top-[559px] left-[74px] font-[PP Eiko Italic] font-light text-[12px] leading-[15px] tracking-[0] capitalize text-[#817379]'
    },
    {
       
        },
         {
        id:7,
        title:'Appartement Bella Vista - Bureau',
        description:"Le mobilier, conçu sur mesure, conjugue bois chaud et tissus clairs tendus, dans une harmonie subtile de matières tactiles. Le luminaire sculptural, fluide et organique, dessine dans l’espace un mouvement... Lire plus +",
        city:'Monaco',
        image_1:'/projects/project_7/project_71.png',
        image_2:'/projects/project_7/project_72.png',
        image_3:'/projects/project_7/project_73.png',
        style:'w-[526px] h-[366px] absolute top-[629px] left-[918px]',
         width:'526',
        height:'366',
        style_img_1:'w-[633px] h-[339px] absolute top-[147px] left-[74px]',
        style_img_2:'w-[296px] h-[339px] absolute top-[147px] left-[760px]',
        style_img_3:'w-[335px] h-[339px] absolute top-[147px] left-[1109px]',
        desc_style:'w-[469px] h-[36px] absolute top-[510px] left-[74px] font-[Helvetica Neue] font-light italic text-[12px] leading-[15px] tracking-[0] text-black',
        city_style:'w-[25px] h-[12px] absolute top-[559px] left-[74px] font-[PP Eiko Italic] font-light text-[12px] leading-[15px] tracking-[0] capitalize text-[#817379]'
    },
    {
        }
]
export default projects