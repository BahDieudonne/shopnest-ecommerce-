import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  LayoutDashboard, Package, Tag, ShoppingBag, Users, Ticket, Boxes, BarChart3, Menu, X, LogOut, Home
} from 'lucide-react';
import { logout } from '../../store/slices/authSlice';

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { to: '/admin/products', icon: Package, label: 'Products' },
  { to: '/admin/categories', icon: Tag, label: 'Categories' },
  { to: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
  { to: '/admin/customers', icon: Users, label: 'Customers' },
  { to: '/admin/coupons', icon: Ticket, label: 'Coupons' },
  { to: '/admin/inventory', icon: Boxes, label: 'Inventory' },
  { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' }
];

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (item) => (item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to));

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-navy-900/[0.02] dark:bg-navy-950">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-900 text-white transform transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/10">
          <Link to="/admin" className="font-display text-xl font-bold">Shop<span className="text-gold-500">Nest</span></Link>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                isActive(item) ? 'bg-gold-500 text-navy-900 font-semibold' : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={17} /> {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <Link to="/" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-white/70 hover:bg-white/5 hover:text-white">
            <Home size={17} /> Back to Store
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-red-300 hover:bg-red-500/10">
            <LogOut size={17} /> Sign Out
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main content */}
      <div className="flex-1 min-w-0">
        <header className="h-16 bg-white dark:bg-navy-900 border-b border-navy-900/10 dark:border-white/10 flex items-center justify-between px-6">
          <button className="lg:hidden text-navy-900 dark:text-white" onClick={() => setSidebarOpen(true)}><Menu size={22} /></button>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm text-navy-900/70 dark:text-white/70">{user?.name}</span>
            <div className="h-9 w-9 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 font-bold text-sm">
              {user?.name?.[0]}
            </div>
          </div>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
