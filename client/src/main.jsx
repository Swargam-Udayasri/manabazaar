import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AppProvider } from "./context/AppContext";
import { TranslationProvider } from "./context/TranslationContext";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <TranslationProvider>
        <AppProvider>
          <App />
        </AppProvider>
      </TranslationProvider>
    </BrowserRouter>
  </React.StrictMode>
);
