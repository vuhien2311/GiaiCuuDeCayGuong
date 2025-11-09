import type { AppProps } from "next/app";
import "zmp-ui/zaui.css";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Tải ZMPRouter chỉ ở client
const ZMPRouter = dynamic(async () => (await import("zmp-ui")).ZMPRouter, {
  ssr: false,
});

export default function MyApp({ Component, pageProps }: AppProps) {
  // Gate để KHÔNG render gì ở server (tắt SSR toàn app)
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  return (
    <ZMPRouter>
      <Component {...pageProps} />
    </ZMPRouter>
  );
}
