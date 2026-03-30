import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useInventory } from './hooks/useInventory';
import Dashboard from './pages/Dashboard';
import ProductPage from './pages/ProductPage';

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link
      to={to}
      className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
        isActive
          ? 'bg-blue-600 text-white shadow-sm'
          : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
      }`}
    >
      {children}
    </Link>
  );
}

function App() {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory();

  return (
    <BrowserRouter>
      <link
        href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <div style={{ minHeight: '100vh', background: '#f4f6fb', fontFamily: "'Geist', sans-serif" }}>

        {/* Top accent line */}
        <div style={{ height: '3px', background: 'linear-gradient(90deg, #2563eb, #7c3aed, #db2777)' }} />

        {/* Navbar */}
        <nav style={{
          position: 'sticky', top: 0, zIndex: 50,
          background: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid #e8eaf0',
          boxShadow: '0 1px 8px rgba(0,0,0,0.05)',
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="18" height="18" fill="none" stroke="white" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: '17px', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1 }}>
                  Stock<span style={{ color: '#2563eb' }}>Master</span>
                </div>
                <div style={{ fontSize: '9px', color: '#94a3b8', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '2px' }}>
                  Inventory System
                </div>
              </div>
            </div>

            {/* Nav */}
            <div style={{ display: 'flex', gap: '4px', background: '#f1f5f9', padding: '4px', borderRadius: '14px' }}>
              <NavLink to="/">Dashboard</NavLink>
              <NavLink to="/products">Manage Products</NavLink>
            </div>

            {/* Live */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '999px', padding: '6px 14px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 0 2px #dcfce7' }} />
              <span style={{ fontSize: '10px', fontWeight: 700, color: '#16a34a', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Live</span>
            </div>
          </div>
        </nav>

        {/* Main */}
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '36px 24px 80px' }}>
          <Routes>
            <Route path="/" element={<Dashboard products={products} />} />
            <Route path="/products" element={
              <ProductPage
                products={products}
                addProduct={addProduct}
                updateQuantity={updateQuantity}
                deleteProduct={deleteProduct}
              />
            } />
          </Routes>
        </main>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid #e8eaf0', background: 'white' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', color: '#94a3b8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>StockMaster v1.0</span>
            <span style={{ fontSize: '11px', color: '#94a3b8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Project Evaluation</span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;