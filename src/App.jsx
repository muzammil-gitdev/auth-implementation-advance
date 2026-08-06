import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import HomeLogin from './pages/HomeLogin'
import Portal from './pages/Portal'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomeLogin />} />
        <Route path='/portal/*' element={<Portal />} />
      </Routes>
    </BrowserRouter >
  )
}

export default App
