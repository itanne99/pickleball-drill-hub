import "@/styles/globals.css";
import { Agentation } from "agentation";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Agentation />
    </>
  );
}
