import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Comprehensive guide for foreign e-commerce brands entering the Chinese market. Learn about platforms, regulations, logistics, and success strategies." />
        <meta name="keywords" content="china ecommerce, sell to china, cross-border, tmall, jd, xiaohongshu, foreign brands, china entry" />
        <link rel="icon" href="/favicon.ico" />
        {/* Google AdSense - will be added during deployment */}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}