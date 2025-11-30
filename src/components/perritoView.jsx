import React from 'react'
import { Carousel } from 'primereact/carousel'

function PerritoView({ perritos }) {
  const perritoTemplate = (perrito) => {
    return (
      <div className="text-center p-4">
        <img 
          src={perrito.image} 
          alt="Perrito" 
          style={{ 
            width: '100%', 
            maxHeight: '500px', 
            objectFit: 'contain', 
            borderRadius: '10px' 
          }}
        />
      </div>
    )
  }

  return (
    <Carousel 
      value={perritos} 
      itemTemplate={perritoTemplate}
      numVisible={1}
      numScroll={1}
      circular
      autoplayInterval={3000}
    />
  )
}

export default PerritoView