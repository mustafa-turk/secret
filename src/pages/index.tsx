import Head from "next/head";
import { CSSProperties, useState } from "react";

import Backdrop, { Origin } from "@/components/backdrop";
import Copy from "@/components/copy";
import Header from "@/components/header";
import LengthPicker from "@/components/length-picker";
import Refresh from "@/components/refresh";
import SecretText from "@/components/secret-text";

import useCopy from "@/hooks/use-copy";
import useSecretGenerator from "@/hooks/use-secret-generator";

import { SECRET_COLOR, SECRET_COLUMNS } from "@/constants";

export default function Home() {
  const { secret, type, regenerate, changeType } = useSecretGenerator();
  const { status, copy } = useCopy(secret);
  const [origin, setOrigin] = useState<Origin>({ x: 0, y: 0 });

  const color = SECRET_COLOR[type];

  return (
    <div
      className='page relative isolate grid min-h-dvh grid-rows-[1fr_auto_1fr] justify-items-center gap-4 px-4 py-3 sm:py-5 text-zinc-950'
      style={{ "--ground": color } as CSSProperties}
    >
      <Head>
        <meta name='theme-color' content={color} key='theme-color' />
      </Head>
      <Backdrop color={color} origin={origin} />

      <Header />

      <main className='w-full max-w-[clamp(560px,88dvh,680px)]'>
        <h1 className='text-balance text-center text-[clamp(2.125rem,min(7vw,7dvh),3.75rem)] font-bold leading-none tracking-[-0.035em]'>
          Generate your password
        </h1>
        <p className='mb-6 mt-3 text-balance text-center sm:mb-8 sm:text-lg'>
          Your secure passwords, only for your eyes.
        </p>

        <div className='rounded-[32px] bg-zinc-950 p-3'>
          <div className='secret-frame'>
            {secret && (
              <SecretText
                key={secret}
                value={secret}
                columns={SECRET_COLUMNS[type]}
                copied={status === "copied"}
              />
            )}
          </div>

          <div className='flex flex-col gap-2 sm:flex-row'>
            <LengthPicker
              selected={type}
              onSelect={(next, from) => {
                setOrigin(from);
                changeType(next);
              }}
            />
            <div className='flex gap-2'>
              <Refresh onClick={regenerate} />
              <Copy status={status} onClick={copy} />
            </div>
          </div>
        </div>
      </main>

      <footer className='self-end'>
        <a
          href='https://mustafaturk.com'
          target='_blank'
          rel='noreferrer'
          className='link'
        >
          Created by Mustafa Türk
        </a>
      </footer>
    </div>
  );
}
