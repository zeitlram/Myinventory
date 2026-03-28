import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useInventory } from './hooks/useInventory';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import './App.css';

function App() {
  const inventoryState = useInventory();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#fafafa] text-slate-900">
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
          <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
            <div className="text-xl font-bold tracking-tighter text-blue-600">STOCK SKIBIDI 67</div>
            
            
              <NavLink to="/" className={({ isActive }) => 
                `text-sm font-medium transition-all ${isActive ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`
              }>หน้าแรก</NavLink>
              <div className="flex gap">

              </div>
              <NavLink to="/products" className={({ isActive }) => 
                `text-sm font-medium transition-all ${isActive ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`
              }>จัดการสต๊อก</NavLink>
            
          </div>
        </nav>

        <main className="max-w-5xl mx-auto px-6 py-12">
          <Routes>
            <Route path="/" element={<Dashboard products={inventoryState.products} />} />
            <Route path="/products" element={<Products {...inventoryState} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;