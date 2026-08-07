import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import HomeLogin from './pages/HomeLogin'
import Portal from './pages/Portal'
import { AuthProvider } from './context/AuthContext'

function App() {

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route index element={<HomeLogin />} />
          <Route path='/portal/*' element={<Portal />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter >
  )
}

export default App
