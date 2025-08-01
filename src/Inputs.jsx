import React, { useState } from 'react'
import AppContext from './AppContext';

const Inputs = ({children}) => {
  const [data, setData]= useState('');
  const [size, setSize]= useState('');
  const [load, setLoad]= useState(false);
  const [img, setImg] = useState();
  return (
    <AppContext.Provider value={{data, setData, size, setSize, img, setImg, load, setLoad}}>{children}</AppContext.Provider>
  )
}

export default Inputs