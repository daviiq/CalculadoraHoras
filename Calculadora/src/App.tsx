import {Routes, Route, Form } from 'react-router';
import Sobre from './paginas/sobre/index'
import Calculadora from './paginas/calculadora';
import NaoExiste from './paginas/404';


function App() {

  return (
    <Routes>
      <Route path='/Sobre' element={<Sobre/>} />
      <Route path='/' element= {<Calculadora/>} />
      <Route path='*' element= {<NaoExiste/>} />
    </Routes>
  )
}

export default App
