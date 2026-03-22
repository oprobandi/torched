import { useRef, useState } from "react";
import Nav          from "./components/Nav";
import Ticker       from "./components/Ticker";
import Hero         from "./components/Hero";
import Stats        from "./components/Stats";
import Demo         from "./components/Demo";
import Examples     from "./components/Examples";
import HowItWorks   from "./components/HowItWorks";
import Features     from "./components/Features";
import Testimonials from "./components/Testimonials";
import FAQ          from "./components/FAQ";
import CTA          from "./components/CTA";
import Footer       from "./components/Footer";
import SignUpModal  from "./components/SignUpModal";
import Toast        from "./components/Toast";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast]         = useState(null);   // { message, icon }
  const demoRef = useRef(null);

  const openModal  = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  const scrollToDemo = () =>
    demoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const showToast = (message, icon = "✅") =>
    setToast({ message, icon });

  return (
    <>
      <Nav     onSignUp={openModal} />
      <Ticker  />

      <main>
        <Hero         onScrollToDemo={scrollToDemo} onSignUp={openModal} />
        <Stats        />
        <Demo         onSignUp={openModal} onToast={showToast} demoRef={demoRef} />
        <Examples     />
        <HowItWorks   />
        <Features     />
        <Testimonials />
        <FAQ          />
        <CTA          onSignUp={openModal} />
      </main>

      <Footer />

      {showModal && (
        <SignUpModal
          onClose={closeModal}
          onSuccess={() => showToast("Account created! Welcome to Torched. 🔥", "🔥")}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          icon={toast.icon}
          onDone={() => setToast(null)}
        />
      )}
    </>
  );
}
