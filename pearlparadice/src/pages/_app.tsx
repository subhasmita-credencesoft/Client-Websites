import { HotelContact } from '@/components/HotelContact';
import type { AppProps } from 'next/app';
import { Provider } from 'react-redux';
import { store } from '@/store';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import Toaster from '@/components/Toaster';
import FloatingActions from '@/components/FloatingActions';
import '@/styles/tailwind.css';
import '@/styles/globals.scss';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <HotelContact>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
      <FloatingActions />
      <BookingModal />
      <Toaster />
    </HotelContact>
    </Provider>
  );
}
