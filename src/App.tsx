import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '@/components/Header';
import Dashboard from '@/pages/Dashboard';
import Receive from '@/pages/Receive';
import Orders from '@/pages/Orders';
import Pickup from '@/pages/Pickup';
import Statistics from '@/pages/Statistics';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100">
        <Header />
        <main className="pb-12">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/receive" element={<Receive />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/pickup" element={<Pickup />} />
            <Route path="/statistics" element={<Statistics />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
