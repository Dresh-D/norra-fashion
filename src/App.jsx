import { useEffect } from 'react';
import { StoreProvider } from './context/StoreContext.jsx';
import Navbar from './components/Navbar.jsx';
import ProductHero from './components/ProductHero.jsx';
import ProductDetails from './components/ProductDetails.jsx';
import Craft from './components/Craft.jsx';
import Related from './components/Related.jsx';
import Newsletter from './components/Newsletter.jsx';
import Footer from './components/Footer.jsx';
import StoreManager from './components/StoreManager.jsx';

export default function App() {
  // Scroll-reveal observer kept for STATIC sections only.
  // (Interactive components no longer use .reveal because re-renders wipe
  // the .in-view class the observer adds — same fix we applied to the FAQ.)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <StoreProvider>
      <Navbar />
      <main>
        <ProductHero />
        <ProductDetails />
        <Craft />
        <Related />
        <Newsletter />
      </main>
      <Footer />
      <StoreManager />
    </StoreProvider>
  );
}
