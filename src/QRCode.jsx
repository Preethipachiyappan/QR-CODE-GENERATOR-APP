import { useState } from "react";



export const QRCode = () => {
    
    const [img,setImg]=useState("");
    const[loading,setLoading]=useState(false);
    const[qrData, setQrData]=useState("https://mail.google.com/mail/u/0/#inbox");
    const[qrSize, setQrSize]=useState("150");
    async function generateQR(){
        setLoading(true);
        try{
          const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;


          setImg(url);
        }catch(error){
         console.error("Error generating QR Code",error);
        }finally{
            setLoading(false);
        }
    }
    function downloadQR(){
        fetch(img).then((response)=>response.blob()).then((blob)=>{
            const link=document.createElement("a");
            link.href=URL.createObjectURL(blob);
            link.download="qrCode.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }).catch((error)=>{
            console.error("Error downloading QR Code",error);
        });
    }
  return (
    <div className="app-container">
         <h1>QR CODE GENERATOR</h1>
         {loading && <p>Please wait....</p>}
        {img && < img src={img} className="qr-code-image"/>}
        <div>
            <label htmlFor="dataInput" className="input-label">
                Data for QR code:
                </label> 
        <input type="text" value={qrData}id="dataInput" placeholder="Enter data for qr code" onChange={(e)=>setQrData(e.target.value)}/>
        <label htmlFor="sizeInput" className="input-label">
            Image size(e.g.,150):
        </label>
        <input type="text" value={qrSize}id="sizeInput"placeholder="Enter image size"onChange={(e)=>setQrSize(e.target.value)}/>
        <button className="generate-button" disabled={loading} onClick={generateQR}>Generate QR code</button>
        <button className="download-button" onClick={downloadQR}>Download QR code</button>

        </div>
        <p className="footer">Designed by Preethi!!!</p>
    </div>
  )
};
 