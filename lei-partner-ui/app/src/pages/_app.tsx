import "@/styles/globals.scss";
import type { AppProps } from "next/app";
import Layout from "@/components/layout";
import {
  HydrationBoundary,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import LanguageProvider from "@/components/providers/language-provider";
import TranslationProvider from "@/components/providers/translation-provider";

export default function App({ Component, pageProps }: AppProps) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        staleTime: Infinity,
      },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={pageProps.dehydratedState}>
        <LanguageProvider>
          <TranslationProvider>
            <Layout>
              <Component {...pageProps} />
            </Layout>
          </TranslationProvider>
        </LanguageProvider>
      </HydrationBoundary>
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}