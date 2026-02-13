import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Vision from './components/Vision';
import Subsidiaries from './components/Subsidiaries';
import TargetAudience from './components/TargetAudience';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Vision />
        <Subsidiaries />
        <TargetAudience />
        <Partners />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
