
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import Footer from './components/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ListsPage from './pages/ListsPage'
import CreateB from './pages/CreateB'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lists" element={<ListsPage />} />
          <Route path="/createPage" element={<CreateB/>}/>
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  )
}

export default App
