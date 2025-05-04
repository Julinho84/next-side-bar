import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Provider, ReactReduxContext  } from "react-redux";
import store from '@/store';
import { createWrapper } from "next-redux-wrapper";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import dynamic from 'next/dynamic'
const NoSSRLayout = dynamic(() => import('./layout'), { ssr: false })

const makestore = () => store
const wrapper = createWrapper(makestore);

// Create a QueryClient instance
const queryClient = new QueryClient();

export default function App({ Component, ...rest }: AppProps) {
  const { store, props } = wrapper.useWrappedStore(rest);
  const { pageProps } = props;
  return (
    <>
    <Provider store={store} context={ReactReduxContext}>
      <QueryClientProvider client={queryClient}>
          <NoSSRLayout>
                <Component {...pageProps} />
          </NoSSRLayout>
      </QueryClientProvider>
    </Provider>
      </>);
}
