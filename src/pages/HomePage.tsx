import React from 'react'
import personImg from '../assets/imgDes.png'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div style={mainSt}>
      <div style={styleTex}>
        <h1 style={ttlStyle}>No worries about messy bookmarks</h1>
        <p style={pStyle}>Your personal online space to save, organize,
           and manage your favorite links. No more losing 
           track of important websites or being tied to a single 
           browser — with Links Vault, your bookmarks are always
           with you.</p>

           <Link to='/lists' style={btnStyle}>View Links</Link>
      </div>
      <img src={personImg} alt="" />
    </div>
  )
}

export default HomePage

const mainSt: React.CSSProperties={
  display: "inline-flex",
  gap: "200px",
  width: "90%",
  marginLeft: '5%',
  marginTop:"8rem",
  fontSize: '30px',
  fontFamily: "sans-serif"
}
const styleTex:React.CSSProperties={
  width: "45%"
}
const ttlStyle: React.CSSProperties={
    color: "#59db38ff",
    textShadow: "1px 1px 1px #6f816bff"
}
const pStyle: React.CSSProperties={
    color: "#144e08ff"
}
const btnStyle: React.CSSProperties ={
  backgroundColor: "#59db38ff",
  color: "#f7f7f7ff",
  borderRadius: '10px',
  boxShadow: "3px 3px 3px #6f816bff",
  padding: "10px 20px",   // optional, adds space inside the button
  width: "150px",
  height: "30px",
  textDecoration: "none", 
}