import  { useState } from 'react'; // زدنا useState
import Navbar from './components/navbar';
import Footer from './components/footer';
import Hero from './components/hero';
import ProductList from './components/listproducts';
import ContactModal from './components/contactus'; // ثبت في اسم الملف عندك

function App() {
  // State باش نتحكموا في الـ Pop-up
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Function تحل المودال
  const openContact = () => setIsContactOpen(true);
  // Function تسكر المودال
  const closeContact = () => setIsContactOpen(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* عدينا الـ Function للـ Navbar */}
      <Navbar onContactClick={openContact} />
      
      <Hero />
      
      <main className="w-full px-6 py-12">
        <ProductList />
      </main>
      
      {/* عدينا الـ Function للـ Footer */}
      <Footer onContactClick={openContact} />

      {/* المودال اللي باش يظهر فوق كل شيء */}
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={closeContact} 
      />
    </div>
  );
}

export default App;