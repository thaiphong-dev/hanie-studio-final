/* eslint-disable @next/next/no-title-in-document-head */

import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Merienda:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <title>Hanie Studio - Professional Beauty Studio in Quy Nhon</title>
        <meta
          name="description"
          content="Discover the finest beauty salon in Quy Nhon offering premium eyelash extensions, nail art, and eyebrow styling services."
        />
        <link rel="icon" href="/logo.png" />
      </Head>
      {/* <body className="antialiased"> */}
      <body className="font-merienda">
        <Main />
        <NextScript />
      </body>

      {/* </body> */}
    </Html>
  );
}
