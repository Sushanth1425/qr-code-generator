import React, { useContext } from 'react'
import AppContext from './AppContext'

const Contents = () => {
  const inputs= useContext(AppContext)
  const URL= `https://api.qrserver.com/v1/create-qr-code/?size=${inputs.size}x${inputs.size}&data=${inputs.data}`
  const genQR=()=>{
    inputs.setLoad(true);
    try{
      fetch(URL)
      .then(res=>inputs.setImg(res.url))
      .then(inputs.setLoad(false))
    }
    catch(er){
      console.error(er)
    }
  }
  const downQR=()=>{
    fetch(inputs.img)
    .then((resp) => resp.blob())
    .then((blob) => {
      const blobUrl = window.URL.createObjectURL(blob); 
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'qr-code.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    })
    .catch((err) => console.error('Download failed', err))
  }

  return (
    <div>
      {inputs.load && <p>Loading...</p>}
      {inputs.img && !inputs.load && <img onClick={downQR} src={inputs.img} alt="Failed...Try Again!!"/>}
      <form action="" className=' text-left' onSubmit={e=>e.preventDefault()}>
        <label className='p-2' htmlFor="dataInput">Data for QR code</label>  <br /> 
        <input type="text" value={inputs.data} onChange={e=>inputs.setData(e.target.value)} />  <br /> <br />
        <label className='p-2' htmlFor="sizeInput">Image Size (e.g. 150) </label>  <br /> 
        <input type="text" value={inputs.size} onChange={e=>inputs.setSize(e.target.value)} />  <br /> <br />
        <button disabled={!inputs.data || !inputs.size} onClick={genQR} >Generate QR</button> 
        <button disabled={!inputs.data || !inputs.size || !inputs.img} onClick={downQR}>Download QR</button>
      </form>
    </div>
  )
}

export default Contents