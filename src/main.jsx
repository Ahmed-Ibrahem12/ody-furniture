import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import "./index.css";
import App from "./App.jsx";
import store from "./redux/store/Store";
import LanguageProvider from "./i18n/LanguageProvider";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <LanguageProvider>
        {/* LazyMotion بيحمّل جزء صغير بس من framer-motion بدل المكتبة كلها */}
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">
            <App />
          </MotionConfig>
        </LazyMotion>
      </LanguageProvider>
    </Provider>
  </BrowserRouter>,
);
