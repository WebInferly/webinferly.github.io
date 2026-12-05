import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/header';
import Footer from './components/footer';

function Layout() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#0b0807]" id="top">
      <Header />
      <main className="w-full">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Toaster position="top-center" />
    </div>
  )
}

export default Layout
