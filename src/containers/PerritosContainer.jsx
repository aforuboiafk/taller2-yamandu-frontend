import React, { useContext } from 'react'
import { PerritosContext } from '../providers/context'
import { Button } from 'primereact/button'
import { ProgressSpinner } from 'primereact/progressspinner'
import PerritoView from '../components/perritoView'

function PerritosContainer() {
  const { perritos, cargarPerritos, loading, error } = useContext(PerritosContext)

  return (
    <div className="container">
      <h1 className='w-100 text-center'>Galería de Perritos</h1>
      <div className="d-flex justify-content-center">
        <Button 
          label="Cargar Perrito" 
          onClick={cargarPerritos} 
          disabled={loading}
          icon="pi pi-plus"
          className="mb-3"
          />
      </div>
      <div className='d-flex justify-content-center'>
      {loading && <ProgressSpinner />}
      {error && <p className="text-danger">Error: {error.message}</p>}
      </div>
      {perritos.length > 0 && !loading && <PerritoView perritos={perritos} />}
    </div>
  )
}

export default PerritosContainer