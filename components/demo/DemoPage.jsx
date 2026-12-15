import React, { useLayoutEffect, useRef } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import styles from "./demo.css?inline";
import shell from "./shell.html?raw";
import { mountDemo } from "./booking";

export default function DemoPage() {
  const ref = useRef(null);
  const { language } = useLanguage();
  useLayoutEffect(() => {
    const host = ref.current;
    const root = host.shadowRoot || host.attachShadow({ mode: "open" });
    const title = document.title;
    document.title = "Demo | SesiFoto";
    root.innerHTML = "<style>" + styles + "</style>" + shell;
    mountDemo(root, host.lang);
    return () => {
      document.title = title;
    };
  }, [language]);
  return (
    <div id="main-content" lang={language === "bm" ? "ms" : "en"} ref={ref} />
  );
}
