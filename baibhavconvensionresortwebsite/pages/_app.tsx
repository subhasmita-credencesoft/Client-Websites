import type { AppProps } from 'next/app';
import { ReduxProvider } from '@/store';
import { Layout } from '@/shared';
import '@/styles/globals.scss';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ReduxProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ReduxProvider>
  );
}
