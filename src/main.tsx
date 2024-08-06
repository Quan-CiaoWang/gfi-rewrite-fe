import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import EditorContextProvider from "./contexts/EditorContext.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <EditorContextProvider>
    <App />
  </EditorContextProvider>
);
