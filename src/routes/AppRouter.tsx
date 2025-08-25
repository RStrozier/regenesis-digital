import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "../App";
import Page from "../Page";
// import NotFoundPage from "./pages/NotFoundPage";

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Define your routes */}
        <Route path="/" element={<App />} />
        <Route path="/page/:pageNumber" element={<Page />} />

        {/* 404 Page */}
        {/* // <Route path="*" element={<NotFoundPage />} /> */}
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;