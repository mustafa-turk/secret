import Head from "next/head";
import type { AppProps } from "next/app";
import { MotionConfig } from "framer-motion";

import { defaultFont } from "@/helpers/fonts";

import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MotionConfig reducedMotion='user'>
      <Head>
        <title>Secret - Generate Your Password</title>
        <meta
          property='og:title'
          content='Secret - Generate Your Password'
          key='title'
        />
        <meta
          property='og:description'
          content='Your secure passwords, only for your eyes.'
          key='description'
        />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
      </Head>
      <div className={defaultFont.className}>
        <Component {...pageProps} />
      </div>
    </MotionConfig>
  );
}
