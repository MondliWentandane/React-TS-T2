import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';

interface Bookmark {
  title: string;
  pageUrl: string;
  desc: string;
  imgUrl: string;
}

const ListsPage = () => {

  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("bookmarks");
    if (saved) {
      setBookmarks(JSON.parse(saved));
    }
  }, []);

  return(
    <div style={mainSt}>
      <h1 style={ttlStyle}>Available Links</h1>
      <hr/>
      <h2>No available Bookmarks for now, please add using the button below</h2>
      {bookmarks.length === 0 ? (
        <p>No bookmarks saved yet.</p>
      ) : (
        bookmarks.map((b, index) => (
          <div key={index} style={{border: "1px solid #ccc", margin: "1rem 0", padding: "1rem"}}>
            <h3>{b.title}</h3>
            <p>URL: {b.pageUrl}</p>
            <p>Description: {b.desc}</p>
            {b.imgUrl && <img src={b.imgUrl} alt={b.title} style={{maxWidth: "200px"}} />}
          </div>
        ))
      )}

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
  fontFamily: "sans-serif"
}
const ttlStyle:React.CSSProperties={
  position: "fixed",
  top: 95,
  color: "#46b642ff"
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

