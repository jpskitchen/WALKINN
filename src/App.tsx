import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import Gifting from './components/Gifting';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import CustomerFeedback from './components/CustomerFeedback';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream selection:bg-gold/30 selection:text-burgundy">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <About />
        <Gallery />
        <Gifting />
        <FAQ />
        <CustomerFeedback />
      </main>
      <Footer />
    </div>
  );
}
