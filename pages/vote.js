import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import toast, { Toaster } from 'react-hot-toast';

const candidates = [
  { id: 1, name: 'Budi & Susi', class: 'XI PPLG 1 / XI DKV 2', vision: 'Mewujudkan OSIS yang kreatif dan inovatif di era digital.', mission: 'Mengadakan lomba e-sport, meningkatkan workshop desain grafis, dan transparansi dana.', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1' },
  { id: 2, name: 'Andi & Maya', class: 'XI TKJ 3 / XI PPLG 2', vision: 'Sekolah hijau dan ramah lingkungan.', mission: 'Pengurangan sampah plastik, bank sampah sekolah, dan taman hidroponik.', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2' },
  { id: 3, name: 'Rizky & Siti', class: 'XI DKV 1 / XI TKJ 1', vision: 'Meningkatkan prestasi akademik dan non-akademik.', mission: 'Bimbingan belajar teman sebaya, liga olahraga rutin, dan apresiasi seni.', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3' },
];

export default function Vote() {
  const [selectedId, setSelectedId] = useState(null);

  const handleVote = async () => {
    if (!selectedId) return toast.error('Pilih salah satu kandidat!');
    
    const candidate = candidates.find(c => c.id === selectedId);

    const result = await Swal.fire({
      title: 'Konfirmasi Pilihan',
      html: `Anda memilih Paslon <b>#0${candidate.id}</b><br>${candidate.name}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Ya, Kirim!',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#3b82f6',
      background: '#1e293b',
      color: '#fff'
    });

    if (result.isConfirmed) {
      toast.success('Vote Berhasil Dikirim!');
      setTimeout(() => window.location.href = '/', 2000);
    }
  };

  return (
    <div className="min-h-screen bg-dark py-12 px-4">
      <Toaster />
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">Pilih Pemimpin Masa Depan</h1>
        <p className="text-center text-slate-400 mb-12">Klik pada kartu untuk melihat visi misi dan memilih.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {candidates.map((c) => (
            <motion.div 
              key={c.id}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedId(c.id)}
              className={`relative cursor-pointer overflow-hidden p-6 rounded-3xl border-2 transition-all ${
                selectedId === c.id ? 'border-blue-500 bg-blue-500/10' : 'border-slate-800 bg-slate-800'
              }`}
            >
              <img src={c.image} alt={c.name} className="w-32 h-32 mx-auto rounded-full mb-4 bg-slate-700" />
              <div className="text-center">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Paslon #0{c.id}</span>
                <h2 className="text-xl font-bold mt-1">{c.name}</h2>
                <p className="text-sm text-slate-400 mb-4">{c.class}</p>
              </div>

              <AnimatePresence>
                {selectedId === c.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-4 pt-4 border-t border-blue-500/30 overflow-hidden">
                    <p className="text-sm font-bold text-blue-400">Visi:</p>
                    <p className="text-xs text-slate-300 mb-2 italic">"{c.vision}"</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {selectedId === c.id && (
                <div className="absolute top-4 right-4 bg-blue-500 text-white rounded-full p-1">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <button 
            onClick={handleVote}
            className="px-12 py-5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xl rounded-2xl shadow-2xl shadow-blue-500/40 transition-all hover:scale-105"
          >
            VOTE SEKARANG
          </button>
        </div>
      </div>
    </div>
  );
}