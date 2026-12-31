import Header from './components/Header'
import Hero from './components/Hero'
import Banner from './components/Banner'
import Menu from './components/Menu'
import About from './components/About'
import Catering from './components/Catering'
import Reviews from './components/Reviews'
import Location from './components/Location'
import Videos from './components/Videos'
import Shop from './components/Shop'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-on-board"
      >
        Naar de inhoud
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <Banner />
        <Menu />
        <About />
        <Catering />
        <Reviews />
        <Location />
        <Videos />
        <Shop />
      </main>
      <Footer />
    </div>
  )
}

export default App
