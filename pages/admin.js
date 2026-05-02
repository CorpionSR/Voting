import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Paslon 01', votes: 120 },
  { name: 'Paslon 02', votes: 155 },
  { name: 'Paslon 03', votes: 98 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

export default function Admin() {
  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-12">
            <h1 className="text-2xl font-bold">Admin Dashboard <span className="text-blue-500">Real-Time</span></h1>
            <div className="px-4 py-2 bg-slate-800 rounded-lg text-sm">Update: Live 🟢</div>
        </header>

        <div className="grid grid-cols-3 gap-6 mb-12">
            {data.map((item, idx) => (
                <div key={idx} className="p-6 bg-slate-900 rounded-2xl border border-slate-800">
                    <p className="text-slate-400 text-sm">{item.name}</p>
                    <h2 className="text-4xl font-bold mt-2">{item.votes} <span className="text-sm font-normal text-slate-500 text-xs">Suara</span></h2>
                </div>
            ))}
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                cursor={{fill: 'transparent'}}
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} 
              />
              <Bar dataKey="votes" radius={[10, 10, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}