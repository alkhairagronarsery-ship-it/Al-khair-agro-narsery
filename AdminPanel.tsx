import React, { useState, useEffect } from 'react';
import { Leaf, RefreshCcw, Lock, Package } from 'lucide-react';

export default function AdminPanel() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "adminalkhirnarsery20008") {
      setIsAuthenticated(true);
      fetchOrders("adminalkhirnarsery20008");
    } else {
      setError("পাসওয়ার্ড ভুল হয়েছে!");
    }
  };

  const fetchOrders = async (pwd: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        headers: {
          "Authorization": pwd
        }
      });
      const data = await res.json();
      if (data.success) {
        setOrders(data.orders);
      } else {
        alert("Failed to load orders");
      }
    } catch(err) {
      console.error(err);
      alert("Error reaching server");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm text-center">
            <Lock className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-6 text-gray-800">অ্যাডমিন প্যানেল লগইন</h2>
            {error && <p className="text-red-500 mb-4 bg-red-50 py-2 rounded">{error}</p>}
            <input 
              type="password" 
              placeholder="পাসওয়ার্ড দিন" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-2 border-gray-200 rounded-xl p-3 mb-6 focus:border-green-500 outline-none"
            />
            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow-lg transition-transform active:scale-95">লগইন করুন</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-gray-900 text-white p-4 sticky top-0 z-10 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold flex items-center gap-2"><Leaf className="text-green-400" /> অ্যাডমিন প্যানেল - আল খাইর নার্সারী</h1>
          <button 
           onClick={() => fetchOrders(password)} 
           className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded font-medium disabled:opacity-50"
           disabled={loading}
          >
            <RefreshCcw size={16} className={loading ? "animate-spin" : ""} /> রিফ্রেশ
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8">
         <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
               <h2 className="text-lg font-bold flex items-center gap-2 text-gray-700">
                  <Package /> সর্বমোট অর্ডারসমূহ ({orders.length})
               </h2>
            </div>
            
            <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100 text-gray-600 text-sm">
                       <th className="p-4 rounded-tl-xl border-b">তারিখ</th>
                       <th className="p-4 border-b">নাম ও ফোন</th>
                       <th className="p-4 border-b">ঠিকানা</th>
                       <th className="p-4 border-b">ডেলিভারী মেথড</th>
                       <th className="p-4 border-b">বিলের পরিমাণ</th>
                       <th className="p-4 border-b rounded-tr-xl">নোট</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr><td colSpan={6} className="text-center p-8 text-gray-400">কোনো অর্ডার পাওয়া যায়নি।</td></tr>
                    ) : (
                      orders.map((o, idx) => (
                        <tr key={idx} className="border-b hover:bg-gray-50 transition-colors">
                          <td className="p-4 text-sm text-gray-500">{new Date(o.createdAt).toLocaleString('bn-BD')}</td>
                          <td className="p-4 font-medium">
                            <span className="block text-gray-900">{o.name}</span>
                            <span className="block text-sm text-green-600 mt-1">{o.phone}</span>
                          </td>
                          <td className="p-4">
                            <span className="block text-sm text-gray-600">{o.address}</span>
                            <span className="block text-xs font-bold text-gray-800 uppercase mt-1 bg-gray-200 px-2 py-0.5 rounded inline-block">{o.district}</span>
                          </td>
                          <td className="p-4 text-sm">
                            {o.deliveryType === 'district' ? 'জেলা (২৫০৳)' : o.deliveryType === 'subdistrict' ? 'উপজেলা (৩৫০৳)' : 'হোম (৫০০৳)'}
                          </td>
                          <td className="p-4 font-bold text-gray-800 text-lg">
                            ৳{1350 + Number(o.deliveryCharge)}
                          </td>
                          <td className="p-4 text-sm text-gray-500 max-w-[200px] truncate" title={o.note}>
                            {o.note || '-'}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
               </table>
            </div>
         </div>
      </main>
    </div>
  );
}
