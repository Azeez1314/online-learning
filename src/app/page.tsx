import { NavBar } from "@/components/nav/nav-bar";
import Footer from "@/components/shadcn-studio/blocks/footer-component-01/footer-component-01";
import LandingPage from "@/components/ui/LandingPage";


export default function Home() {
  return (
    <div>
      <NavBar />
      <LandingPage />
      <Footer />
    </div>
  );
}
