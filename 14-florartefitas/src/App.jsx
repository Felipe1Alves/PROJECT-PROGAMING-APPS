import Footer from './components/Footer'
import Header from './components/Header'
import { HomePage } from './pages/HomePage'
import './App.css'

function App() {
  return (
    <div className="storefront">
      <Header />
      <HomePage />
      <Footer />
    </div>
  )
}

export default App
