import type React from "react"


const Navbar:React.FC =() => {
  return (
      <nav style={navStyle}>
        <div style={logoStyle}>WebVolt</div>
        <div style={divSt}>
          <button style={btnSize}>Feature</button>
          <button style={btnSize}>About Us</button>
          <button style={otherBn}>Sign In</button>
        </div>
      </nav>
  )
}

export default Navbar

/**== Below is my Style == */
const navStyle: React.CSSProperties ={
  backgroundColor: '#a2f7adff',
  position: 'fixed',
  top: 1,
  display: "inline-flex",
  justifyContent: "space-between",
  width: "100%",
  height: "8%"
}
const logoStyle:React.CSSProperties ={
  marginLeft:"1%",
  marginTop: "1%",fontSize: "25px"
  
}
const btnSize:React.CSSProperties = {
  backgroundColor: "transparent",
  borderStyle: "solid",
  borderColor: "#169c09ff",
  borderWidth: 1,
  borderRadius: "40px",
  width: "67px",
  fontSize: "12.1px",
  color: "#127512ff",
  boxShadow: "1px 2px 1px"
}
const otherBn:React.CSSProperties = {
  backgroundColor: "#d7e7d5ff",
  borderWidth: 1,
  borderRadius: "40px",
  width: "65px",
  fontSize: "11px",
  color: "#116d11ff",
  boxShadow: "1px 2px 1px"
}
const divSt:React.CSSProperties={
  marginRight: "2%",
  display: "inline-flex",
  gap: "2%",
  height: "50%",
  marginTop: "12px"
}

