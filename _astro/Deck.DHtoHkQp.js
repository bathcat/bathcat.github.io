import{t as e}from"./react.CmU_e8vp.js";import{n as t,t as n}from"./use-deck.t3LZe9QC.js";import{c as r,i,n as a,o,r as s,t as c,u as l,v as u}from"./FlowbiteIcons.sk6lZsoH.js";import{t as d}from"./jsx-runtime.C2aMnSBe.js";var f=e(),p=d(),m=()=>{let e=t();return(0,p.jsxs)(`div`,{className:`       
          font-mono
          min-w-16
          p-2
          text-gray-700 
          border 
          border-gray-700 
          font-medium 
          rounded-lg 
          text-sm 
          text-center
          inline-flex
          items-center 
          justify-between
          me-2
          dark:border-gray-500
          dark:text-gray-500`,children:[(0,p.jsx)(`span`,{children:e.currentSlide+1}),(0,p.jsx)(`span`,{children:`/`}),(0,p.jsx)(`span`,{children:e.slideCount})]})},h=({onClick:e=()=>({}),children:t,disabled:n=!1,title:r=``})=>(0,p.jsx)(`button`,{type:`button`,title:r,disabled:n,onClick:e,className:`
      p-2
      text-gray-700 
      border 
      border-gray-700 
      font-medium 
      rounded-lg 
      text-sm 
      text-center
      inline-flex
      items-center 
      me-2
      dark:border-gray-500
      dark:text-gray-500
      ${n?`bg-gray-200 dark:bg-gray-800`:`dark:hover:bg-gray-500 dark:hover:text-white  hover:text-white   hover:bg-gray-700  `}
      `,children:t}),g=()=>{let e=t();return(0,p.jsx)(h,{title:e.mode===`FullScreen`?`Normal`:`Full screen`,onClick:()=>e.setMode(e.mode===`FullScreen`?`Normal`:`FullScreen`),children:e.mode===`FullScreen`?(0,p.jsx)(o,{}):(0,p.jsx)(r,{})})},_=({className:e})=>{let n=t();return(0,p.jsxs)(`div`,{className:`
            ${e||``}
            flex 
            flex-row
            print:hidden
            `,children:[(0,p.jsx)(h,{title:`First`,disabled:n.currentSlide===0,onClick:()=>n.first(),children:(0,p.jsx)(a,{})}),(0,p.jsx)(h,{title:`Previous`,disabled:!n.hasPrevious,onClick:()=>n.previous(),children:(0,p.jsx)(s,{})}),(0,p.jsx)(h,{title:`Next`,disabled:!n.hasNext,onClick:()=>n.next(),children:(0,p.jsx)(i,{})}),(0,p.jsx)(h,{title:`Last`,disabled:n.currentSlide===n.slideCount-1,onClick:()=>n.last(),children:(0,p.jsx)(l,{})}),(0,p.jsx)(g,{}),(0,p.jsx)(h,{title:`Print`,onClick:()=>{n.print()},children:(0,p.jsx)(u,{})}),(0,p.jsx)(m,{}),(0,p.jsx)(`a`,{href:`../`,children:(0,p.jsx)(h,{title:`Up`,children:(0,p.jsx)(c,{})})})]})},v=({slideCount:e,children:r})=>{let i=t();return(0,f.useEffect)(()=>{n({currentSlide:0,slideCount:e})},[e]),(0,f.useEffect)(()=>{let e=e=>{e.key===`ArrowRight`?i.next():e.key===`ArrowLeft`&&i.previous()};return document.addEventListener(`keyup`,e),()=>document.removeEventListener(`keyup`,e)},[i]),(0,p.jsxs)(`div`,{className:`
        ${i.mode===`FullScreen`&&`opacity-100 z-50 h-screen w-screen absolute left-0 top-0`}
      `,children:[(0,p.jsx)(_,{className:`
          absolute 
          bottom-0 
          left-0 
          z-20
          opacity-10 
          hover:opacity-100 
          print:opacity-0
          transition-opacity 
          duration-300
          p-4
          `}),(0,p.jsx)(`div`,{className:`
        print:flex
        print:flex-col
        bc-deck
      `,children:r})]})};export{v as Deck};