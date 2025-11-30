import React, { useState } from 'react'
import { PerritosContext } from './context'
import { getPerritos } from '../services/PerritosService';

function PerritosProvider({children}) {

  const [perritos, setPerritos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const cargarPerritos = ()=>{
    setLoading(true);
    setError(null);
    getPerritos()
        .then((response)=>{
            setPerritos(prevPerritos => [...prevPerritos, response]);
        })
        .catch((e)=> setError(e))
        .finally(()=>{
            setLoading(false);
        });
  }
  
  const globalState = {perritos, cargarPerritos, loading, error}
  
  return (
    <PerritosContext.Provider value={globalState}>{children}</PerritosContext.Provider>
  )
}

export default PerritosProvider