import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Leaf, ShoppingCart, Star, CheckCircle, Package, Truck, Phone, MapPin, Search } from 'lucide-react';

const PLANT_DATA = [
  { id: 1, name: "মালেশিয়ান হলুদ রাম্বুটান", desc: "মিষ্টি ও রসালো, অল্প সময়ে ফলন হয়", img: "https://i.ibb.co.com/4wMqChdL/image.jpg" },
  { id: 2, name: "কাশ্মেরী আপেল", desc: "গরম আবহাওয়াতেও ফলনশীল, সুমিষ্ট", img: "https://i.ibb.co.com/3mr6hsBc/image.jpg" },
  { id: 3, name: "ব্ল্যাক রুবি আঙ্গুর", desc: "কালো রঙের অত্যন্ত মিষ্টি আঙ্গুর, ছাদে চাষোপযোগী", img: "https://i.ibb.co.com/FLPWSS7s/image.jpg" },
  { id: 4, name: "সিডলেস হাকিপ লিচু", desc: "বীজহীন, অত্যন্ত সুস্বাদু এবং উন্নত জাত", img: "https://i.ibb.co.com/TMRqGnw9/image.jpg" },
  { id: 5, name: "ব্লাড অরেঞ্জ মাল্টা", desc: "রক্তের মত লাল এবং প্রচুর ভিটামিন সি সমৃদ্ধ", img: "https://i.ibb.co.com/Vc5tnD7q/image.jpg" },
  { id: 6, name: "ভিয়েতনাম পিংক কাঁঠাল", desc: "আকর্ষণীয় গোলাপি রঙের বারোমাসি কাঁঠাল", img: "https://i.ibb.co.com/KjrYqJzt/image.jpg" },
  { id: 7, name: "তাইওয়ান পিংক পেয়ারা", desc: "ভেতরে গোলাপি রঙের সুমিষ্ট পেয়ারা", img: "https://i.ibb.co.com/vvHXDMkL/image.jpg" },
  { id: 8, name: "সুপার ভাগোয়া আনার", desc: "কচি রোদেই লাল টকটকে ফলন, উচ্চ ফলনশীল", img: "https://i.ibb.co.com/q3MKkJfs/image.jpg" },
  { id: 9, name: "জাপানি মিয়াজাকি আম", desc: "পৃথিবীর সবচেয়ে দামি আম, দৃষ্টিনন্দন লাল রং", img: "https://i.ibb.co.com/BHD2Xgc1/image.webp" },
  { id: 10, name: "কাটিমন আম", desc: "বারোমাসি আম, বছরে তিনবার ফলন দেয়", img: "https://i.ibb.co.com/8Dz29Wf8/image.jpg" }
];

const DISTRICTS = [
  "Bagerhat", "Bandarban", "Barguna", "Barisal", "Bhola", "Bogra", "Brahmanbaria", "Chandpur", 
  "Chapai Nawabganj", "Chattogram", "Chuadanga", "Comilla", "Cox's Bazar", "Dhaka", "Dinajpur", 
  "Faridpur", "Feni", "Gaibandha", "Gazipur", "Gopalganj", "Habiganj", "Jamalpur", "Jashore", 
  "Jhalokati", "Jhenaidah", "Joypurhat", "Khagrachhari", "Khulna", "Kishoreganj", "Kurigram", 
  "Kushtia", "Lakshmipur", "Lalmonirhat", "Madaripur", "Magura", "Manikganj", "Meherpur", 
  "Moulvibazar", "Munshiganj", "Mymensingh", "Naogaon", "Narail", "Narayanganj", "Narsingdi", 
  "Natore", "Netrokona", "Nilphamari", "Noakhali", "Pabna", "Panchagarh", "Patuakhali", "Pirojpur", 
  "Rajbari", "Rajshahi", "Rangamati", "Rangpur", "Satkhira", "Shariatpur", "Sherpur", "Sirajganj", 
  "Sunamganj", "Sylhet", "Tangail", "Thakurgaon"
];

function LandingPage() {
  const [district, setDistrict] = useState("");
  const [deliveryType, setDeliveryType] = useState("");
  const [deliveryCharge, setDeliveryCharge] = useState("");
  const [formData, setFormData] = useState({ name: "", phone: "", address: "", note: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Auto-calculate delivery charge
  useEffect(() => {
    if (deliveryType === "district") {
      setDeliveryCharge("250");
    } else if (deliveryType === "subdistrict") {
      setDeliveryCharge("350");
    } else if (deliveryType === "home") {
      setDeliveryCharge("500");
    }
  }, [deliveryType]);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address || !district || !deliveryType) {
      alert("অনুগ্রহ করে সব তথ্য দিন");
      return;
    }
    
    setIsSubmitting(true);
    
    const orderDetails = {
      ...formData,
      district,
      deliveryType,
      deliveryCharge: Number(deliveryCharge),
    };

    try {
      // 1. Submit to API (MongoDB)
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderDetails)
      });
      
      // 2. Submit to Formspree for immediate Email notification
      const formspreePayload = {
        name: formData.name,
        phone: formData.phone,
        district: district,
        address: formData.address,
        deliveryMethod: deliveryType,
        deliveryCharge: deliveryCharge,
        note: formData.note,
        totalPayable: 1350 + Number(deliveryCharge),
      };

      await fetch('https://formspree.io/f/mlgvnzor', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json' 
        },
        body: JSON.stringify(formspreePayload)
      });

      setShowSuccess(true);
    } catch(err) {
      alert("অর্ডার সংরক্ষণ করতে সমস্যা হয়েছে, আবার চেষ্টা করুন।");
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToOrder = () => {
    document.getElementById("order-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative text-center"
          >
            <button onClick={() => window.location.reload()} className="absolute top-4 right-4 text-gray-500 hover:text-red-500 bg-gray-100 rounded-full p-2">✕</button>
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">অভিনন্দন!</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              প্রিয় গ্রাহক, আপনার অডার সফল হয়েছে। আগামী ২৪ ঘন্টার মধ্যে আমাদের একজন প্রতিনিধি আপনার সাথে যোগাযোগ করে ডেলিভারী চার্জ নিয়ে অডার কনফার্ম করবেন। ধন্যবাদ।
            </p>
          </motion.div>
        </div>
      )}

      {/* Header */}
      <header className="bg-green-700 text-white sticky top-0 z-40 shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            <Leaf className="text-green-300" />
            আল খাইর এগ্রো নার্সারী
          </h1>
          <button onClick={scrollToOrder} className="bg-yellow-400 hover:bg-yellow-500 text-green-900 px-4 py-2 rounded-lg font-bold text-sm shadow-md transition-all active:scale-95">অর্ডার করুন</button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* Banner Section */}
        <section className="bg-white mb-8 border-b border-gray-200 shadow-sm relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-green-100 z-0"></div>
           <div className="relative z-10 px-4 py-12 md:py-20 text-center flex flex-col items-center">
             <span className="bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-bold mb-4 inline-block">ধামাকা অফার!</span>
             <h2 className="text-3xl md:text-5xl font-extrabold text-green-900 leading-tight mb-6">
                ১০ পিছ বারোমাসি ফলের চারার ধামাকা কম্বো প্যাকেজ
             </h2>
             
             <div className="flex flex-col items-center mb-8 bg-white/60 p-6 rounded-2xl backdrop-blur-sm border border-green-200">
                <div className="text-gray-500 text-lg font-medium">প্যাকেজ মূল্য:</div>
                <div className="flex items-center gap-4 mt-1">
                   <div className="relative">
                      <span className="text-2xl text-gray-400 font-bold bg-white px-2 rounded">২০০০ ৳</span>
                      <div className="absolute top-1/2 left-0 w-full h-1 bg-red-500 transform -translate-y-1/2 -rotate-6"></div>
                   </div>
                   <span className="text-4xl md:text-5xl font-black text-green-600">১৩৫০ ৳</span>
                </div>
             </div>

             <motion.button 
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               onClick={scrollToOrder}
               className="bg-red-600 hover:bg-red-700 text-white text-xl md:text-2xl font-bold px-8 py-5 rounded-full shadow-xl shadow-red-600/30 flex items-center gap-3 animate-pulse"
             >
               <ShoppingCart size={28} />
               অডার করতে এখানে ক্লিক করুন
             </motion.button>
           </div>
        </section>

        {/* Package List Box */}
        <section className="px-4 mb-16">
          <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 md:p-8">
            <h3 className="text-2xl font-bold flex items-center gap-2 mb-6 text-green-800 border-b pb-4">
              <Package className="text-green-600" /> প্যাকেজে যা যা থাকছে:
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
              {PLANT_DATA.map((plant, i) => (
                <li key={i} className="flex flex-col mb-1 border-b md:border-b-0 border-gray-100 pb-2">
                  <span className="flex items-center gap-2 font-medium text-gray-800"><CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" /> {i+1}. {plant.name}</span>
                </li>
              ))}
            </ul>
             <div className="mt-8 pt-4 border-t border-dashed border-gray-300 text-center">
                 <p className="text-xl font-bold text-gray-700">১০ পিছ বারোমাসি ফলের চারা পাচ্ছেন মোট <span className="text-green-600 text-2xl">১৩৫০ টাকায়</span></p>
             </div>
          </div>
        </section>

        {/* Detailed Image List */}
        <section className="px-4 mb-16">
          <h2 className="text-3xl font-black text-center mb-10 text-gray-900 border-b-2 border-green-500 inline-block mx-auto pb-2">চারাগুলোর বিস্তারিত ছবি</h2>
          <div className="flex flex-col gap-12">
            {PLANT_DATA.map((plant, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                key={i} 
                className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row group"
              >
                <div className="md:w-1/2 overflow-hidden relative">
                  <img 
                    src={plant.img} 
                    alt={plant.name} 
                    onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/e2e8f0/475569?text=Image+Not+Found'; }}
                    className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-700 bg-gray-200" 
                  />
                  <div className="absolute top-4 left-4 bg-green-600 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-lg">
                    {i+1}
                  </div>
                </div>
                <div className="md:w-1/2 p-6 md:p-10 flex flex-col justify-center bg-gradient-to-br from-green-50 to-white">
                  <h3 className="text-3xl font-extrabold text-green-800 mb-4">{plant.name}</h3>
                  <p className="text-xl text-gray-600 border-l-4 border-green-400 pl-4 bg-green-50/50 py-2 rounded-r pr-2 shadow-inner">
                    {plant.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12 bg-green-100 p-8 rounded-2xl shadow-sm border border-green-200">
             <p className="text-xl font-medium text-gray-800 mb-6">আমাদের চারাগুলো অত্যন্ত যত্ন সহকারে গ্রাফটিং করা, যেগুলো খুবই দ্রুত ফলনশীল। ছাদ বাগানে বা মাঠে বাণিজ্যিকভাবে চাষের জন্য এগুলো শতভাগ উপযোগী।</p>
             <button onClick={scrollToOrder} className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-transform active:scale-95 text-xl flex items-center justify-center gap-2 mx-auto">
               এখুনি অডার করুন <ShoppingCart />
             </button>
          </div>
        </section>

        {/* Customer Reviews Spotlight */}
        <section className="px-4 mb-20">
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
             
             <div className="relative z-10 flex flex-col items-center text-center">
                 <div className="flex gap-1 mb-4 text-yellow-400">
                    {[1,2,3,4,5].map(n => <Star key={n} fill="currentColor" />)}
                 </div>
                 <h2 className="text-3xl md:text-4xl font-black mb-6">আমাদের প্রতি গ্রাহকদের আস্থা</h2>
                 <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-4">
                   গত মাসে আমাদের নার্সারী থেকে <strong>৫০ জনেরও বেশি</strong> গ্রাহক এই কম্বো প্যাকেজটি রিসিভ করেছেন এবং ছাদে লাগিয়েছেন। তারা রিসিভ করার পর চারার সতেজতা দেখে মুগ্ধ হয়ে ইতিমধ্যে অনেকে তাদের আত্মীয়-স্বজনের জন্য পুনরায় অর্ডার করেছেন!
                 </p>
                 <p className="text-green-400 font-bold bg-green-900/50 px-4 py-2 rounded-full inline-block">100% আসল জাতের নিশ্চয়তা</p>
             </div>
          </div>
        </section>

        {/* Billing Form Section */}
        <section id="order-form" className="px-4 pb-24">
           {/* Critical Note Pop-up style box */}
           <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-xl shadow-md mb-8 relative overflow-hidden group">
              <div className="flex items-start gap-3 relative z-10">
                 <div className="bg-red-100 p-2 rounded-full mt-1">
                   <AlertCircle className="text-red-600 w-6 h-6" />
                 </div>
                 <div>
                    <h3 className="font-bold text-red-800 text-lg mb-2">⛔ বি:দ্র: কিছু গুরুত্বপূর্ণ শর্তাবলী</h3>
                    <p className="text-red-700 font-medium leading-relaxed">
                      অডার কনফার্ম করতে শুধুমাত্র ডেলিভারী চার্জ টা আগে প্রদান করতে হবে। ঠান্ডা মাথায় বুঝে শুনে অডার করবেন। একবার অডার করলে পরে সেটা ক্যানসেল করতে পারবেন না। উক্ত বিষয়টির জন্য আমরা আন্তরিকভাবে দুঃখিত, ধন্যবাদ।
                    </p>
                 </div>
              </div>
           </div>

           {/* The Form */}
           <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 border border-gray-100">
              <h2 className="text-3xl font-extrabold text-center mb-8 border-b pb-4">আপনার অর্ডার নিশ্চিত করুন</h2>
              <form onSubmit={handleOrder} className="space-y-6">
                 <div>
                   <label className="block font-bold text-gray-700 mb-2">আপনার নাম</label>
                   <input required type="text" onChange={(e)=>setFormData({...formData, name: e.target.value})} className="w-full border-2 border-gray-200 rounded-xl p-4 text-lg focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none transition-all" placeholder="আপনার সম্পূর্ণ নাম লিখুন" />
                 </div>

                 <div>
                   <label className="block font-bold text-gray-700 mb-2">আপনার মোবাইল নাম্বার</label>
                   <input required type="tel" onChange={(e)=>setFormData({...formData, phone: e.target.value})} className="w-full border-2 border-gray-200 rounded-xl p-4 text-lg focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none transition-all" placeholder="01XXXXXXXXX" />
                 </div>

                 <div>
                   <label className="block font-bold text-gray-700 mb-2">আপনার সম্পূর্ণ ঠিকানা</label>
                   <textarea required rows={3} onChange={(e)=>setFormData({...formData, address: e.target.value})} className="w-full border-2 border-gray-200 rounded-xl p-4 text-lg focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none transition-all" placeholder="গ্রাম/রাস্তা, থানা, পোস্ট সহ বিস্তারিত ঠিকানা লিখুন"></textarea>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-bold text-gray-700 mb-2">জেলা নির্বাচন করুন</label>
                      <select required value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full border-2 border-gray-200 rounded-xl p-4 text-lg focus:border-green-500 focus:ring-4 text-gray-700 outline-none transition-all appearance-none bg-gray-50">
                        <option value="">-- জেলা নির্বাচন করুন --</option>
                        {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-gray-700 mb-2">ডেলিভারী মেথড</label>
                      <select required value={deliveryType} onChange={(e) => setDeliveryType(e.target.value)} className="w-full border-2 border-green-200 rounded-xl p-4 text-lg focus:border-green-500 focus:ring-4 text-gray-700 outline-none transition-all appearance-none bg-green-50">
                        <option value="">-- কোথায় রিসিভ করবেন? --</option>
                        <option value="district">জেলা পর্যায়ে (২৫০ টাকা)</option>
                        <option value="subdistrict">উপজেলা পর্যায়ে (৩৫০ টাকা)</option>
                        <option value="home">হোম ডেলিভারী (৫০০ টাকা)</option>
                      </select>
                    </div>
                 </div>

                 {deliveryCharge && (
                   <div className="bg-green-50 p-4 rounded-xl flex justify-between items-center border border-green-200 mt-6 font-bold text-lg">
                      <span className="text-gray-700">পণ্যের মূল্য:</span>
                      <span className="text-gray-900">৳১৩৫০</span>
                   </div>
                 )}

                 {deliveryCharge && (
                   <div className="bg-green-50 p-4 rounded-xl flex justify-between items-center border border-green-200 mt-2 font-bold text-lg">
                      <span className="text-gray-700">ডেলিভারি চার্জ:</span>
                      <span className="text-gray-900">৳{deliveryCharge}</span>
                   </div>
                 )}

                 {deliveryCharge && (
                   <div className="bg-green-600 text-white p-4 rounded-xl flex justify-between items-center mt-2 font-black text-xl shadow-md">
                      <span>সর্বমোট পে করতে হবে:</span>
                      <span>৳{1350 + Number(deliveryCharge)}</span>
                   </div>
                 )}

                 <div className="mt-8">
                   <label className="block font-bold text-gray-700 mb-2">অতিরিক্ত নোট (অপশনাল)</label>
                   <textarea rows={2} onChange={(e)=>setFormData({...formData, note: e.target.value})} className="w-full border-2 border-gray-200 rounded-xl p-4 focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none transition-all" placeholder="অর্ডার বিষয়ে কোনো স্পেশাল রিকোয়েস্ট থাকলে লিখুন..."></textarea>
                 </div>

                 <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-extrabold text-2xl py-6 rounded-2xl shadow-xl hover:shadow-red-600/40 transition-all flex justify-center items-center gap-3 mt-8 active:scale-[0.98]"
                 >
                   {isSubmitting ? "প্রসেস হচ্ছে..." : "অডার করুন"}
                   <ShoppingCart className="w-6 h-6" />
                 </button>
              </form>
           </div>
        </section>
      </main>
      
      <footer className="bg-green-900 text-green-100 py-12 text-center">
         <div className="max-w-4xl mx-auto px-4 flex flex-col items-center">
             <h3 className="text-2xl font-bold mb-4 font-serif">আল খাইর এগ্রো নার্সারী</h3>
             <ul className="space-y-2 mb-6">
                <li className="flex items-center justify-center gap-2"><MapPin size={18}/> চাপাইনবাবগঞ্জ সদর</li>
                <li className="flex items-center justify-center gap-2"><Phone size={18}/> 01680589614 (Phone & WhatsApp)</li>
                <li className="flex items-center justify-center gap-2"><Truck size={18}/> alkhairagronarsery@gmail.com</li>
             </ul>
             <p className="text-sm opacity-60">© {new Date().getFullYear()} Al Khair Agro Nursery. All Rights Reserved.</p>
         </div>
      </footer>
    </div>
  );
}

// Icon for alert
const AlertCircle = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
)

export default LandingPage;
