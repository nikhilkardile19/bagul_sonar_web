import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { EnquiryProvider } from './Enquiry'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappLink } from '../lib/helpers'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <EnquiryProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:bg-ivory focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
      {!pathname.startsWith('/product/') && (
        <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"
          className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#1F7A4D] text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)] transition-transform hover:scale-105">
          <WhatsAppIcon size={26} />
        </a>
      )}
    </EnquiryProvider>
  )
}
