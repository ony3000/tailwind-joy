import { hydrateRoot } from "react-dom/client";
import App from "./app.js";

hydrateRoot(document.getElementById("app")!, <App />, {
  onRecoverableError: (error) => console.error(error),
});
