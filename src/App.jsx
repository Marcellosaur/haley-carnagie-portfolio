import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Committee from "./pages/Committee";
import Home from "./pages/Home";
import { sectionRoutes } from "./data/portfolio";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/committee" element={<Committee />} />
          {sectionRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<Navigate to={`/#${route.sectionId}`} replace />}
            />
          ))}
          <Route path="/profile" element={<Navigate to="/" replace />} />
          <Route path="/assignments" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
