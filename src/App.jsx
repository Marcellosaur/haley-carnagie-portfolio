import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Assignments from "./pages/Assignments";
import Committee from "./pages/Committee";
import GuestReflection from "./pages/GuestReflection";
import Home from "./pages/Home";
import Introduction from "./pages/Introduction";
import Profile from "./pages/Profile";
import Reflection from "./pages/Reflection";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/introduction" element={<Introduction />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/reflection" element={<Reflection />} />
          <Route path="/committee" element={<Committee />} />
          <Route path="/guest-reflection" element={<GuestReflection />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
