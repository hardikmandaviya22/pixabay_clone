import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import PixabayState from "./context/PixabayState.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

createRoot(document.getElementById("root")).render(
  <PixabayState>
    <App />
  </PixabayState>
);