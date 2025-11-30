import { Route, Routes } from 'react-router'
import InicioContainer from './containers/InicioContainer'
import PerritosContainer from './containers/PerritosContainer'
import { Menubar } from 'primereact/menubar';

function App() {
  const items = [{
    label: "Inicio",
    url: "/"
  }, {
    label: "Perritos",
    url: "/perritos"
  }]
  
  return (
    <>
      <div>
        <Menubar model={items}></Menubar>
      </div>
      <div className='mt-4'>
        <Routes>
          <Route path='/' element={<InicioContainer />}></Route>
          <Route path='/perritos' element={<PerritosContainer />}></Route>
        </Routes>
      </div>
    </>
  )
}

export default App