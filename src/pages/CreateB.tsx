import React, { useState } from 'react'
import img from '../assets/green.png'

const CreateB = () => {

    const [title, setTitle] = useState<string>("");
    const [pageUrl, setPUrl] = useState<string>("");
    const [desc, setDescr] = useState<string>("");
    const [imgUrl, setImgUrl] = useState<string>("");

    const [tempTitle, setTempTitle] = useState<string>("");
    const [tempPageUrl, setTempPUrl] = useState<string>("");
    const [tempDesc, setTempDescr] = useState<string>("");
    const [tempImgUrl, setTempImgUrl] = useState<string>("");

    const submitForm =() =>{
        setTitle(tempTitle);
        setPUrl(tempPageUrl);
        setDescr(tempDesc);
        setImgUrl(tempImgUrl);

    const newBookmark = {
      title: tempTitle,
      pageUrl: tempPageUrl,
      desc: tempDesc,
      imgUrl: tempImgUrl,
    };


    const existing = localStorage.getItem("bookmarks");
    const bookmarks = existing ? JSON.parse(existing) : [];
    bookmarks.push(newBookmark);

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));    

       
        setTempTitle("");
        setTempPUrl("");
        setTempDescr("");
        setTempImgUrl("");
    }


  return (
    <div style={{display: "inline-flex"}}>
    <div style={alll}>
      <div style={imgStuyle}>
        
      </div>
      <div style={formStyle}>
        <div style={formHolders}>
            <table>
            <thead>
                <tr>
                    <td><h2>Create Bookmarks</h2></td>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>
                        <label>Title</label> <br />
                        <input type="text" value={tempTitle} onChange={(x)=> setTempTitle(x.target.value)} style={inputStyle} />
                    </td>
                </tr>
                <tr>
                    <td>
                        <label>Page URL</label> <br />
                        <input type="text" value={tempPageUrl} onChange={(x)=> setTempPUrl(x.target.value)} style={inputStyle} />
                    </td>
                </tr>
                <tr>
                    <td>
                        <label>Description</label> <br />
                        <textarea value={tempDesc} onChange={(x)=> setTempDescr(x.target.value)} rows={4} cols={64} style={areaStyle} ></textarea>
                    </td>
                </tr>
                <tr>
                    <td>
                        <label>Image URL</label> <br />
                        <input type="text" value={tempImgUrl} onChange={(x)=> setTempImgUrl(x.target.value)} style={inputStyle} />
                    </td>
                </tr>
                <tr>
                    <td> <button style={btnStyle} onClick={submitForm}>Submit</button></td>
                </tr>
            </tbody>
        </table>
        </div>
      </div>

    </div>
        <div style={suggStyle}>
            <div>
                <p>Title: {title} <br />
                   Page URL: {pageUrl} <br />
                   Description: {desc} <br />
                   Image URL: {imgUrl}</p>
            </div>
        </div>
    </div>
  )
}

export default CreateB


const alll:React.CSSProperties={
  marginTop: "95px",
  display: "inline-flex",
  marginLeft: "0rem",

}
const imgStuyle:React.CSSProperties={
   backgroundColor: "#52943dff",
   backgroundRepeat: "no-repeat",
   backgroundSize: "cover",
   backgroundPosition: "center",
   height: "27rem",
   width: "15rem",
   backgroundImage: `url(${img})`
}
const formStyle:React.CSSProperties={
    backgroundColor: "#a9f3a9ff",
    color: "#079607ff",
    height: "27rem",
    width: "45rem",
    borderTopRightRadius: "25px",
    borderBottomRightRadius: "25px",
  fontFamily: "sans-serif",
  fontSize: '19PX'
}
const formHolders:React.CSSProperties={
    marginLeft: '2rem',

}
const inputStyle:React.CSSProperties={
    width: "23rem",
    height: "1.4rem",
    borderRadius: "0.5rem",
    borderColor: "transparent",
    color: "#0a440aff",
    fontSize: "15px"
}
const areaStyle:React.CSSProperties={
    borderRadius: "0.5rem",
    borderColor: "transparent",
    color: "#0a440aff",
    fontSize: "17px"
}
const btnStyle:React.CSSProperties = {
  backgroundColor: "#2cb40aff",
  color: "#f7f7f7ff",
  borderRadius: '8px',
  borderColor: "transparent",
  boxShadow: "3px 3px 3px #6f816bff",
  padding: "10px 20px",   // optional, adds space inside the button
  width: "130px",
  height: "30px",
  marginLeft: '9rem',
  marginTop: '1rem',
  fontSize: '20px',
  lineHeight: '3px'
}
const suggStyle:React.CSSProperties={
    width: "17rem",
    height: "35rem",
    marginLeft: "5rem",
    marginTop: "5.8rem",
    backgroundColor: "#a9f3a9ff",
    borderRadius: '25px'
}

