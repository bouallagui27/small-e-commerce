import  { useState } from 'react';
import Navbar from './components/navbar';
import Footer from './components/footer';
import Hero from './components/hero';
import ProductList from './components/listproducts';
import ContactModal from './components/contactus';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => setIsContactOpen(true);
  const closeContact = () => setIsContactOpen(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onContactClick={openContact} />
      
      <Hero />
      
      <main className="w-full px-6 py-12">
        <ProductList />
      </main>
      
      <Footer onContactClick={openContact} />

      <ContactModal 
        isOpen={isContactOpen} 
        onClose={closeContact} 
      />
    </div>
  );
}

export default App;