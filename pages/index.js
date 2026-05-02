import { useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase';
import toast, { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function Login() {
  const [name, setName] = useState('');
  const [token, setToken] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    // Logika Login: Cek token di tabel 'voters'
    // Mockup logic for prototype:
    if (token === 'ADMIN123') {
        router.push('/admin');
        return;
    }
    
    toast.loading('Mengecek akses...');
    // Real logic: const { data, error } = await supabase.from('voters').select('*').eq('token', token).single();
    
    setTimeout(() => {
        toast.dismiss();
        router.push('/vote');
    }, 1500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-dark px-4">
      <Toaster />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 bg-slate-800 rounded-3xl shadow-2xl border border-slate-700"
      >
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white">E-Voting OSIS 2026</h1>
            <p className="text-slate-400 mt-2">Silahkan login untuk memberikan suara</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Nama Lengkap</label>
            <input 
              type="text" required 
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white"
              placeholder="Masukkan nama sesuai absen"
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password (Token Unik)</label>
            <input 
              type="password" required 
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white"
              placeholder="Masukkan kode unik panitia"
              onChange={(e) => setToken(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all">
            Masuk ke Bilik Suara
          </button>
        </form>
      </motion.div>
    </div>
  );
}