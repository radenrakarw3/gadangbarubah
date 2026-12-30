import "@fontsource-variable/inter";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-700.css";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Use createRoot for client-side rendering (no SSR body)
createRoot(document.getElementById("root")!).render(<App />);
