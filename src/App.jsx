import './App.css'
import Header from './components/Header'
import Sobre from './components/Sobre'
import Projetos from './components/Projetos'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Header />
      <main>
        <Sobre />
        <Projetos />
      </main>
      <Footer />
    </div>
  )
}

export default App