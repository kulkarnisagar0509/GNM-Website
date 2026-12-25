import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ModalProvider from "@/components/modals/ModalProvider";

import Home from "@/app/page";
import About from "@/app/about/page";
import Contact from "@/app/contact/page";
import Programs from "@/app/programs/page";
import Webinars from "@/app/webinars/page";
import Privacy from "@/app/privacy/page";
import Terms from "@/app/terms/page";
import NotFound from "@/app/not-found";

/**
 * App — root layout (Navbar + main + Footer) with client-side routing.
 * Mirrors the original Next.js layout.js structure.
 */
export default function App() {
  return (
    <ModalProvider>
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/webinars" element={<Webinars />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ModalProvider>
  );
}