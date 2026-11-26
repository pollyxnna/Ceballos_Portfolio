
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ theme, toggleTheme }) {
  return (
    <div className="app-shell" id="top">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="page-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
