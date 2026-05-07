import  { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactUs = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    // هوني حطيتلك الـ IDs متاعك اللي طلعناهم مع بعضنا
    emailjs.sendForm(
      'service_imogrub',   
      'template_vq7k8ag',  
      form.current,
      'c76vG-eGptariS7xX'  
    )
   .then(() => {
        alert("Meryel Oussema! Message mcha l Bloom 🌸");
        form.current.reset();
        setIsSending(false);
    }, () => {
        alert("Fama mochkla sghira, jareb mara okhra!");
        setIsSending(false);
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-gray-900 mb-4">Contact Bloom</h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            وصلنا لأي استفسار والا طلب خاص، أحنا هوني باش نعاونوك تختار أحلى ورد.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 bg-gray-50 p-8 md:p-16 rounded-[3rem] shadow-sm">
          
          {/* Info Section */}
          <div className="space-y-10">
            <div className="flex items-start gap-5">
              <div className="bg-pink-100 p-4 rounded-2xl text-pink-500">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">Location</h4>
                <p className="text-gray-600">Sfax, Tunisia 🇹🇳</p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="bg-blue-100 p-4 rounded-2xl text-blue-500">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">Call Us</h4>
                <p className="text-gray-600">+216 22 444 888</p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="bg-green-100 p-4 rounded-2xl text-green-500">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">Email Support</h4>
                <p className="text-gray-600">hello@bloom.tn</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                name="from_name" // لازم نفس الاسم اللي في الـ Template
                placeholder="Your Name" 
                required 
                className="p-4 rounded-2xl border border-gray-200 bg-white focus:ring-2 focus:ring-pink-200 outline-none transition-all"
              />
              <input 
                type="email" 
                name="from_email" // لازم نفس الاسم اللي في الـ Template
                placeholder="Your Email" 
                required 
                className="p-4 rounded-2xl border border-gray-200 bg-white focus:ring-2 focus:ring-pink-200 outline-none transition-all"
              />
            </div>
            <textarea 
              name="message" // لازم نفس الاسم اللي في الـ Template
              placeholder="How can we help you?" 
              rows="5" 
              required
              className="p-4 rounded-2xl border border-gray-200 bg-white focus:ring-2 focus:ring-pink-200 outline-none transition-all"
            ></textarea>
            
            <button 
              type="submit" 
              disabled={isSending}
              className="bg-gray-900 text-white p-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-pink-600 transition-all shadow-lg disabled:opacity-50"
            >
              {isSending ? "Sending..." : "Send Message"}
              {!isSending && <Send size={18} />}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default ContactUs;