import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-white pt-16 pb-8 px-12 border-t border-gray-100 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <h4 className="font-bold text-gray-800 mb-4">About Bloom</h4>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            Premium florist delivering fresh, beautiful flowers for every special occasion.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-gray-800 mb-4">Quick Links</h4>
          <ul className="text-gray-500 text-sm space-y-2">
            <li className="hover:text-pink-400 cursor-pointer">Shop All</li>
            <li className="hover:text-pink-400 cursor-pointer">Wedding Flowers</li>
           <li>
  <Link 
    smooth 
    to="/contactus" 
    className="hover:text-pink-400 cursor-pointer transition-colors"
  >
    Contact Us
  </Link>
</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-800 mb-4">Contact</h4>
          <p className="text-gray-500 text-sm">hello@bloom.com</p>
          <p className="text-gray-500 text-sm">+1 (555) 123-4567</p>
        </div>
      </div>
      <div className="text-center text-gray-400 text-xs border-t border-gray-50 pt-8">
        © 2026 Bloom. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;