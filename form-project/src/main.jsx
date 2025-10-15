import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store"; // prende automaticamente index.js
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom"; 

// Creo la root React e avvolgo l'app con il Provider Redux
createRoot(document.getElementById("root")).render(
  <React.StrictMode> {/* Wrapper principale che gestisce la navigazione */}
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
  );