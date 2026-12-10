import Layout from '../components/Layout/Layout'
import { PagesTopLoader } from 'nextjs-toploader/pages';
import '../styles/globals.css'
import '../styles/curewith3d-home.css';
import { useRouter } from "next/router";
import Head from "next/head";
import Script from "next/script";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const canonicalUrl =
    "https://www.curewith3d.com" +
    (router.asPath === "/" ? "" : router.asPath);
  return (
    <Layout>
      <Head>
        <link rel="canonical" href={canonicalUrl} />
      </Head>
      <PagesTopLoader />
      <Component {...pageProps} />
      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
        strategy="afterInteractive"
      />
      <Script
        id="tawk-to"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/6ab0d7a59f1b36344f6cd6d7/1k31cko2t';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
            })();
          `,
        }}
      />
    </Layout>
  )
}

export default MyApp
