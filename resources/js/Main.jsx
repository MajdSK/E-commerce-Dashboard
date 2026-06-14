import './bootstrap';
import React, { StrictMode, useState, useEffect } from 'react';
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./App";
import { useLanguage, LanguageProvider } from "./context/language-context";

const container = document.getElementById('root');
ReactDOM.createRoot(container).render(
  <StrictMode>
    <LanguageProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </LanguageProvider>
  </StrictMode>
);

