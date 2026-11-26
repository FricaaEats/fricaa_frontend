import { BrowserRouter, Routes, Route } from "react-router";
import { CartProvider } from "./context/CartProvider.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { Footer } from "./components/Footer.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { MenuPage } from "./pages/MenuPage.jsx";
import { HowItWorksPage } from "./pages/HowItWorksPage.jsx";
import { BecomeCookPage } from "./pages/BecomeCookPage.jsx";
import { BecomeDriverPage } from "./pages/BecomeDriverPage.jsx";
import { RefundRequestPage } from "./pages/RefundRequestPage.jsx";
import { CheckoutPage } from "./pages/CheckoutPage.jsx";
import { OrderConfirmedPage } from "./pages/OrderConfirmedPage.jsx";
import { NotFoundPage } from "./pages/NotFoundPage.jsx";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage.jsx";
import { TermsOfServicePage } from "./pages/TermsOfServicePage.jsx";
import { ClosedBanner } from "./components/ClosedBanner.jsx";
import { QuizPage } from "./pages/QuizPage.jsx";
import { SmsProgramPage } from "./pages/SmsProgramPage.jsx";

export default function App() {
  return (
   <BrowserRouter>
  <CartProvider>
    <div className="flex min-h-screen flex-col bg-cream font-body text-midnight">
      <ClosedBanner />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/become-a-cook" element={<BecomeCookPage />} />
          <Route path="/become-a-driver" element={<BecomeDriverPage />} />
          <Route path="/refund-request" element={<RefundRequestPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmed" element={<OrderConfirmedPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/sms-program" element={<SmsProgramPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/special-quiz" element={<QuizPage special />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  </CartProvider>
</BrowserRouter>
  );
}
