import { Routes, Route, Navigate } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import WelcomePage from "./pages/WelcomePage";

export default function App() {
  const isLogged = !!localStorage.getItem("access_token");

  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/*" element={<AppRouter />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
