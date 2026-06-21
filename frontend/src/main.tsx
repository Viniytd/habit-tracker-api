
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";

  // Tipografia: Fraunces (display/serifa de carimbo), IBM Plex Sans (UI) e
  // IBM Plex Mono (números/dados, efeito "ficha de caderneta").
  import "@fontsource/fraunces/500.css";
  import "@fontsource/fraunces/600.css";
  import "@fontsource/fraunces/700.css";
  import "@fontsource/fraunces/900.css";
  import "@fontsource/fraunces/600-italic.css";
  import "@fontsource/ibm-plex-sans/400.css";
  import "@fontsource/ibm-plex-sans/500.css";
  import "@fontsource/ibm-plex-sans/600.css";
  import "@fontsource/ibm-plex-sans/700.css";
  import "@fontsource/ibm-plex-mono/400.css";
  import "@fontsource/ibm-plex-mono/500.css";
  import "@fontsource/ibm-plex-mono/600.css";

  import "./styles/index.css";

  createRoot(document.getElementById("root")!).render(<App />);
  