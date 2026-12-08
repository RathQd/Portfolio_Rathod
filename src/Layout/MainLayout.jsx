import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";
import NeuralBackground from "@/components/NeuralBackground";

const MainLayout = () => (
  <>
    <NeuralBackground />
    <div className="site">
      <Navbar />
      <main><Outlet /></main>
      <footer>© {new Date().getFullYear()} Dharmraj Rathod · AI &amp; Data Engineer · <a href="#home" style={{ color: "inherit" }}>back to top ↑</a></footer>
    </div>
  </>
);
export default MainLayout;
