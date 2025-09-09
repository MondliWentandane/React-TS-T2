import React from 'react'
import personImg from '../assets/imgDes.png'

const ListsPage:React.FC = () => {
  return (
<div style={mainSt}>
  <h1 style={{fontSize: "21px"}}>Available Links</h1>
  <div style={boxStyle}>
     <div id='imgDiv' style={imgDivs}>
      
     </div>
     <div id='textDiv' style={textDivs}>
      <h3 style={{position: 'absolute', top: 94}}>Google Chrome</h3>
      <p style={{fontSize: 15, marginTop:25}}>Google Chrome is a free web browser developed by Google, designed to provide a fast, 
         simple, and secure way to access the internet. It is used by millions of people worldwide 
         for browsing websites, streaming content, and accessing web applications.</p>
     </div>
     <div id='btnDiv' style={btnDivs}>
       <button style={btnStyl}>Edit</button>
       <button style={btnStyl}>Delete</button>
     </div>
  </div>
</div>
  )
}

export default ListsPage;






/**
 * == Here is my style ====
 */
const mainSt: React.CSSProperties={
  
  marginBottom: '25rem',
  width: "10rem",
  marginLeft: '17%',
  
}
const boxStyle:React.CSSProperties={
  borderTopStyle: "solid",
  borderWidth: "1.5px",
  width: "75rem",
  height: "fit-content",
  display: "inline-flex",
  gap: '22px'
}
const imgDivs:React.CSSProperties={
  backgroundColor: "#bffcb0ff",
  width: "8%",
  height: "4.5rem",
  marginTop: "5px",
  borderRadius: '0.4rem'
}
const textDivs:React.CSSProperties={
  width: "70%",
  height: "4.5rem",
  marginTop: "5px",
}
const btnDivs:React.CSSProperties={
  width: "8%",
  height: "4rem",
  marginTop: "5px",
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  paddingTop: '10px',
  alignItems: "end"
}

const btnStyl:React.CSSProperties ={
  width: "61%",
  fontSize: "11px",
  boxShadow: "2px 2px 2px #030503ff",
  color: "#26a306ff",
  borderColor: "#26a306ff"
  
}


