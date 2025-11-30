import React from 'react'

function inicioContainer() {
  return (
    <div>
      <h1 className='w-100 text-center text-primary'>Bienvenidos a la Galería de Perritos Yeii</h1>
      <div className='d-flex flex-column align-items-center justify-content-center mt-5'>
        <p><a href='/perritos' class="link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover">Ir a la Galería de Perritos</a></p>

        <img className='w-100' src="https://media4.giphy.com/media/v1.Y2lkPTZjMDliOTUybWJlbG1vM3plcGNmdHdwejF4aTd3em9seWF5ajdvNGI4amM0aG1sbyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/k2Da0Uzaxo9xe/giphy.gif" alt="" />
      </div>
      <p className='w-100 text-center px-6'>Acá dejaré un lorem ipsum para darle colors <br></br>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente atque illum aliquid, sunt impedit cumque pariatur unde dolorem, rem tenetur officiis repellat hic, adipisci quidem modi alias at expedita rerum?
      </p>
      
    </div>
  )
}

export default inicioContainer