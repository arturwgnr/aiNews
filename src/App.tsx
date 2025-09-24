import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import Favourites from './pages/Favourites'
import News from './pages/News'


function App() {


  return (
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Landing/>} />
    <Route path='/news' element={<News/>} />
    <Route path='/news/favourites' element={<Favourites/>} />
   </Routes>
   </BrowserRouter>
  )
}

export default App
