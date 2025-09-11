import React from 'react'

const Footer:React.FC = () => {
  return (
    <div style={footStyle}>
        <h3>WebVolt</h3>
        <div style={dataSt}>
        <p>Use cases</p>
        <p>Explore</p>
        <p>Sources</p>
        </div>

    </div>
  )
}

export default Footer

const footStyle:React.CSSProperties={
  backgroundColor: '#a2f7adff',
  position: 'fixed',
  bottom: 1,
  left: 0,
  display: "inline-flex",
  justifyContent: "space-between",
  width: "100%",
  height: "8%"
}
const dataSt:React.CSSProperties={
  display: "inline-flex",
  justifyContent: "space-between",    
  marginRight: "80px",
  width: "30%"
}
