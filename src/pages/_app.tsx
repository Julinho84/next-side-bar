import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Provider, ReactReduxContext  } from "react-redux";
import store from '@/store';
//import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import dynamic from 'next/dynamic'
import QueryProvider from "@/context/QueryProvider";
const NoSSRLayout = dynamic(() => import('./layout'), { ssr: false })


// Create a QueryClient instance
//const queryClient = new QueryClient();

export default function App({ Component, pageProps }: AppProps) {

  return (
    <>
    <QueryProvider>
      <Provider store={store} context={ReactReduxContext}>
        {/* <QueryClientProvider client={queryClient}> */}
            <NoSSRLayout>
                  <Component {...pageProps} />
            </NoSSRLayout>
        {/* </QueryClientProvider> */}
      </Provider>
    </QueryProvider>
      </>);
}
