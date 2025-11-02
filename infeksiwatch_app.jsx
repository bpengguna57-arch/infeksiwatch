import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useNavigate, Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { LogOut } from 'lucide-react';

function ProtectedRoute({ children }) {
  const loggedIn = localStorage.getItem('loggedIn');
  if (!loggedIn) return <Navigate to="/" replace />;
  return children;
}

function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username && password) {
      localStorage.setItem('loggedIn', 'true');
      navigate('/dashboard');
    } else alert('Masukkan username dan password');
  };

  useEffect(() => {
    if (localStorage.getItem('loggedIn')) navigate('/dashboard');
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-400 to-cyan-400">
      <img src="/logo.png" alt="InfeksiWatch Logo" className="w-24 mb-4 drop-shadow-lg" />
      <Card className="w-96 p-6 shadow-lg bg-white/90 backdrop-blur-md">
        <h1 className="text-2xl font-bold text-center mb-4 text-blue-700">InfeksiWatch Login</h1>
        <Input placeholder="Username" className="mb-3" value={username} onChange={e => setUsername(e.target.value)} />
        <Input placeholder="Password" type="password" className="mb-3" value={password} onChange={e => setPassword(e.target.value)} />
        <Button onClick={handleLogin} className="w-full bg-blue-600 hover:bg-blue-700 text-white">Login</Button>
      </Card>
    </div>
  );
}

function Dashboard() {
  const pasien = [
    { nama: 'Budi Santoso', alat: 'Kateter', lokasi: 'ICU', tanggalPasang: '2025-10-30', status: 'Aktif', risiko: 'Sedang' },
    { nama: 'Siti Aminah', alat: 'Infus', lokasi: 'Ruang Bedah', tanggalPasang: '2025-10-28', status: 'Perlu Ganti', risiko: 'Tinggi' },
    { nama: 'Rudi Hartono', alat: 'Ventilator', lokasi: 'ICU', tanggalPasang: '2025-10-25', status: 'Aktif', risiko: 'Rendah' }
  ];

  return (
    <div className="p-6 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">Dashboard Utama</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pasien.map((p, i) => (
          <Card key={i} className="p-4 shadow-lg border-t-4 border-blue-500 bg-white hover:shadow-xl transition">
            <p><b>Nama:</b> {p.nama}</p>
            <p><b>Alat:</b> {p.alat}</p>
            <p><b>Lokasi:</b> {p.lokasi}</p>
            <p><b>Tanggal Pasang:</b> {p.tanggalPasang}</p>
            <p><b>Status:</b> {p.status}</p>
            <p><b>Risiko:</b> <span className={`font-semibold ${p.risiko === 'Tinggi' ? 'text-red-500' : p.risiko === 'Sedang' ? 'text-yellow-500' : 'text-green-600'}`}>{p.risiko}</span></p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function UploadFoto() {
  const [file, setFile] = useState(null);
  const [uploaded, setUploaded] = useState(false);

  const handleUpload = e => {
    setFile(e.target.files[0]);
    setUploaded(true);
  };

  return (
    <div className="p-6 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <h2 className="text-3xl font-bold text-blue-700 mb-4">Upload Foto Luka</h2>
      <Card className="p-6 bg-blue-50 border-2 border-blue-300 rounded-xl">
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-blue-400 rounded-xl p-6 bg-gradient-to-br from-white to-blue-100">
          <Input type="file" accept="image/*" onChange={handleUpload} className="cursor-pointer bg-white p-2 rounded-lg" />
          {uploaded && <p className="mt-4 text-green-700 font-semibold">✅ Foto sudah diunggah: {file?.name}</p>}
        </div>
      </Card>
    </div>
  );
}

function ChecklistAseptik() {
  const checklist = ['Cuci tangan', 'Sterilisasi alat', 'Gunakan sarung tangan', 'Gunakan masker', 'Desinfeksi area', 'Gunakan dressing steril', 'Buang limbah medis sesuai SOP', 'Gunakan pelindung wajah', 'Catat waktu tindakan'];
  const [checked, setChecked] = useState([]);

  const toggle = item => setChecked(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);

  return (
    <div className="p-6 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <h2 className="text-3xl font-bold text-blue-700 mb-4">Checklist Aseptik Petugas</h2>
      <Card className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
        {checklist.map((item, i) => (
          <div key={i} className="flex items-center space-x-3 mb-3 bg-white rounded-lg shadow-sm p-2 hover:bg-blue-100 transition">
            <Checkbox checked={checked.includes(item)} onCheckedChange={() => toggle(item)} />
            <span className="text-gray-800">{item}</span>
          </div>
        ))}
        <p className="text-green-600 font-semibold mt-3">Checklist selesai: {checked.length} / {checklist.length}</p>
        <Button className="mt-3 bg-blue-600 text-white hover:bg-blue-700">Simpan Checklist</Button>
      </Card>
    </div>
  );
}

function GrafikRisiko() {
  const data = [
    { name: 'Infeksi Luka', value: 20 },
    { name: 'Infeksi Kateter', value: 10 },
    { name: 'Infeksi Ventilator', value: 15 },
    { name: 'Infeksi Infus', value: 30 },
    { name: 'Lainnya', value: 25 }
  ];
  const colors = ['#3b82f6', '#f59e0b', '#ef4444', '#10b981', '#8b5cf6'];

  return (
    <div className="p-6 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <h2 className="text-3xl font-bold text-blue-700 mb-4">Grafik Risiko Infeksi</h2>
      <Card className="p-6 bg-white border border-blue-200 shadow-lg rounded-xl">
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" outerRadius={120} label>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

function LaporanAudit() {
  const laporan = [
    { tanggal: '2025-11-01', petugas: 'Suster Lina', tindakan: 'Pemasangan kateter', hasil: 'Sesuai prosedur', risiko: 'Rendah' },
    { tanggal: '2025-11-02', petugas: 'Perawat Joko', tindakan: 'Penggantian dressing', hasil: 'Terlambat 2 jam', risiko: 'Sedang' },
    { tanggal: '2025-11-03', petugas: 'Suster Melati', tindakan: 'Pembersihan area infus', hasil: 'Steril', risiko: 'Rendah' },
    { tanggal: '2025-11-04', petugas: 'Dr. Ahmad', tindakan: 'Penggantian ventilator', hasil: 'SOP dipenuhi', risiko: 'Sedang' }
  ];

  return (
    <div className="p-6 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">Laporan Audit Digital</h2>
      <Card className="p-6 bg-white shadow-lg border-l-4 border-blue-600">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-100 text-blue-700 font-semibold">
              <th className="p-2 border">Tanggal</th>
              <th className="p-2 border">Petugas</th>
              <th className="p-2 border">Tindakan</th>
              <th className="p-2 border">Hasil</th>
              <th className="p-2 border">Risiko</th>
            </tr>
          </thead>
          <tbody>
            {laporan.map((l, i) => (
              <tr key={i} className="text-center hover:bg-blue-50">
                <td className="border p-2">{l.tanggal}</td>
                <td className="border p-2">{l.petugas}</td>
                <td className="border p-2">{l.tindakan}</td>
                <td className="border p-2">{l.hasil}</td>
                <td className={`border p-2 font-semibold ${l.risiko === 'Tinggi' ? 'text-red-600' : l.risiko === 'Sedang' ? 'text-yellow-500' : 'text-green-600'}`}>{l.risiko}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function NavBar() {
  const navigate = useNavigate();
  const menu = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/upload', label: 'Upload Foto' },
    { to: '/checklist', label: 'Checklist' },
    { to: '/grafik', label: 'Grafik Risiko' },
    { to: '/laporan', label: 'Laporan' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('loggedIn');
    navigate('/');
  };

  return (
    <div className="flex items-center justify-between bg-blue-700 text-white p-4 shadow-md">
      <div className="flex items-center gap-3">
        <img src="/logo.png" alt="logo" className="w-8 h-8" />
        <h1 className="text-lg font-semibold">InfeksiWatch</h1>
      </div>
      <div className="flex gap-4">
        {menu.map((m, i) => <Link key={i} to={m.to} className="hover:underline text-lg">{m.label}</Link>)}
        <Button onClick={handleLogout} variant="destructive" className="bg-red-600 hover:bg-red-700 flex items-center gap-2"><LogOut size={16} /> Logout</Button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div>
                <NavBar />
                <Routes>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="upload" element={<UploadFoto />} />
                  <Route path="checklist" element={<ChecklistAseptik />} />
                  <Route path="grafik" element={<GrafikRisiko />} />
                  <Route path="laporan" element={<LaporanAudit />} />
                </Routes>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
