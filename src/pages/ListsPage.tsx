import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';

interface Bookmark {
  title: string;
  pageUrl: string;
  desc: string;
  imgUrl: string;
}

const ListsPage = () => {
  const [Bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  useEffect(()=>{
    const saved = localStorage.getItem("bookmarks");
    if(saved){
      setBookmarks(JSON.parse(saved));
    }
  },[]);


    const handleDelete = (index: number) => {
    const updated = Bookmarks.filter((_, i) => i !== index);
    setBookmarks(updated);
    localStorage.setItem("bookmarks", JSON.stringify(updated));

    alert("Successfully Deleted....")

  };

  return(
    <div style={mainSt}>
      <h1 style={ttlStyle}>Available Links</h1>
      <hr/>
      <div style={blocksHolder}>
      {Bookmarks.length === 0 ? (
        <h2>No Available Bookmarks Yet. Please click the add button bellow
          on your <strong>Right Hand Side...</strong>
        </h2>
      ):(
        Bookmarks.map((b, x) =>(
          <div key={x} style={boxStyle}>
            <div id='imgDiv' style={imgDivs} onClick={() => window.open(b.pageUrl, "_blank")}>
              <img src={b.imgUrl} alt=""  style={imgStyle}/>
            </div>
            <div id='textDiv' style={textDivs} onClick={() => window.open(b.pageUrl, "_blank")}>
              <h3 style={titleStyle}>{b.title}</h3>
              <p style={descStyle}>{b.desc}</p>
            </div>
              <div id='btnDiv' style={btnDivs}>
                    <button style={btnStyl}>Edit</button>
                    <button style={btnStyl} onClick={() => handleDelete(x)}>Delete</button>
              </div>
          </div>
          
        ))
      )}
      </div>


      <Link to="/createPage" style={linkingBtn}>Add</Link>
    </div>
   

  )
  
}
export default ListsPage;


/**
 * == Here is my style ====
 */
const mainSt: React.CSSProperties={
  position:"fixed",
  top: 145,
  width: "85rem",
  height: "32rem",
  marginLeft: '5%',
  marginBottom:"27rem",
  fontSize: '18px',
  fontFamily: "sans-serif",
  display: "flex",
  flexDirection: "column"
}
const ttlStyle:React.CSSProperties={
  position: "fixed",
  top: 95,
  color: "#46b642ff"
}

const blocksHolder:React.CSSProperties={
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  overflowY: "auto",
  height: "calc(100% - 3rem)",
  paddingRight: "1rem"
}

const boxStyle:React.CSSProperties={
  display: "inline-flex",
  gap: "10px",
  flexShrink: 0
  
}
const imgDivs:React.CSSProperties={
 backgroundColor: "#b3fa9dff",
 width: "8rem",
 height: "6rem",
 borderRadius: "10px"
}
const imgStyle:React.CSSProperties={
   width: "5rem",
 height: "4rem",
 padding: "1rem",

}
const textDivs:React.CSSProperties={
  height: "6rem",
  marginBottom: "",
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start"  
}
const titleStyle:React.CSSProperties={
  margin: "0",
  marginBottom: "0.3rem"
}
const descStyle:React.CSSProperties={
  fontSize: 15,
  margin: "0"
}
const btnDivs:React.CSSProperties={
  display: "flex",
  flexDirection: 'column',
  gap: "0.4rem",
  paddingTop: "29px"
}
const btnStyl:React.CSSProperties={
  backgroundColor: "#ecf1ebff",
  borderWidth: 1,
  borderRadius: "40px",
  borderColor: "transparent",
  width: "65px",
  height: "1.8rem",
  fontSize: "15px",
  color: "#149614ff",
  boxShadow: "1px 2px 1px",
  
}

const linkingBtn: React.CSSProperties = {
  position: 'absolute',
  top: '450px', // Exact position
  backgroundColor: "#ccecd3ff",
  color: "#46b642ff",
  width: "60px",
  height: "60px",
  display: "inline-block",
  textAlign: "center",   
  lineHeight: "62px",      
  borderRadius: "50px",
  borderColor: "#ffffffff",
  boxShadow: "2px 2px 2px #101310ff",
  textDecoration: "none",  // remove underline
  fontWeight: "bold",
  marginLeft: "95%",
  borderStyle: "solid"
  
};

