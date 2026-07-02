import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { AppIcons } from './UiIcons';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const LogoIcon = AppIcons.logo;
  const CartIcon = AppIcons.cart;
  const MenuIcon = AppIcons.menu;
  const ChevronDownIcon = AppIcons.chevronDown;
  const LogOutIcon = AppIcons.logOut;

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.inner}>
        <Link to="/" style={styles.logo}>
          <div style={styles.logoDot}><LogoIcon size={18} color="#fff" /></div>
          <span>MediRun</span>
        </Link>

        <div style={styles.links}>
          <Link to="/products" style={styles.link}>Shop</Link>
          <Link to="/track" style={styles.link}>Track order</Link>
          {user?.role === 'admin' && <Link to="/admin" style={{ ...styles.link, color: 'var(--coral)' }}>Admin</Link>}
        </div>

        <div style={styles.actions}>
          <Link to="/cart" style={styles.cartBtn}>
            <CartIcon size={16} /> Cart {count > 0 && <span style={styles.badge}>{count}</span>}
          </Link>
          {user ? (
            <div style={{ position: 'relative' }}>
              <button style={styles.userBtn} onClick={() => setMenuOpen(!menuOpen)}>
                <div style={styles.avatar}>{user.name[0]}</div>
                <span style={{ fontSize: 14 }}>{user.name.split(' ')[0]}</span> <ChevronDownIcon size={14} />
              </button>
              {menuOpen && (
                <div style={styles.dropdown}>
                  <Link to="/orders" style={styles.dropItem} onClick={() => setMenuOpen(false)}>My orders</Link>
                  <button style={{ ...styles.dropItem, color: 'var(--coral)', background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }} onClick={handleLogout}><LogOutIcon size={14} style={{ marginRight: 8, verticalAlign: 'text-bottom' }} />Logout</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">Sign in</Link>
          )}
        </div>

        <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><MenuIcon size={22} /></button>
      </div>

      {menuOpen && (
        <div style={styles.mobileMenu}>
          <Link to="/products" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/cart" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Cart ({count})</Link>
          <Link to="/track" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Track order</Link>
          {user ? (
            <>
              <Link to="/orders" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>My orders</Link>
              {user.role === 'admin' && <Link to="/admin" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Admin panel</Link>}
              <button style={{ ...styles.mobileLink, color: 'var(--coral)', background: 'none', border: 'none', width: '100%', textAlign: 'left' }} onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link to="/login" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Sign in</Link>
          )}
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: { background: '#fff', borderBottom: '1px solid var(--gray-200)', position: 'sticky', top: 0, zIndex: 100 },
  inner: { display: 'flex', alignItems: 'center', height: 64, gap: 24 },
  logo: { display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600, fontSize: 18, color: 'var(--teal)' },
  logoDot: { width: 36, height: 36, borderRadius: 10, background: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 },
  links: { display: 'flex', gap: 24, marginLeft: 8 },
  link: { fontSize: 14, fontWeight: 500, color: 'var(--gray-500)', transition: 'color 0.15s' },
  actions: { marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 },
  cartBtn: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 500, color: 'var(--gray-700)', padding: '7px 14px', borderRadius: 8, border: '1.5px solid var(--gray-200)', position: 'relative' },
  badge: { background: 'var(--teal)', color: '#fff', borderRadius: '50%', width: 18, height: 18, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  userBtn: { display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: '1.5px solid var(--gray-200)', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontSize: 14 },
  avatar: { width: 28, height: 28, borderRadius: '50%', background: 'var(--teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 13 },
  dropdown: { position: 'absolute', right: 0, top: '110%', background: '#fff', border: '1px solid var(--gray-200)', borderRadius: 10, boxShadow: 'var(--shadow)', minWidth: 160, overflow: 'hidden', zIndex: 200 },
  dropItem: { display: 'block', padding: '10px 16px', fontSize: 14, color: 'var(--gray-700)', transition: 'background 0.1s' },
  hamburger: { display: 'none', background: 'none', border: 'none', fontSize: 22, color: 'var(--gray-700)', marginLeft: 'auto' },
  mobileMenu: { background: '#fff', borderTop: '1px solid var(--gray-200)', padding: '8px 0' },
  mobileLink: { display: 'block', padding: '12px 20px', fontSize: 15, color: 'var(--gray-700)', fontWeight: 500, cursor: 'pointer' },
};
