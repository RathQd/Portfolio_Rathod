import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";
import NeuralBackground from "@/components/NeuralBackground";

const MainLayout = () => (
  <>
    <NeuralBackground />
    <div className="site">
      <Navbar />
      <main><Outlet /></main>
      <footer>built with React · framer‑motion · a lot of ☕ — © {new Date().getFullYear()} Dharmraj Rathod</footer>
    </div>
  </>
);
export default MainLayout;
