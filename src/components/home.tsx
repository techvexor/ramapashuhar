import Header from "./Header";
import Hero from "./Hero";
import Products from "./Products";
import About from "./About";
import Distribution from "./Distribution";
import Contact from "./Contact";
import Footer from "./Footer";
import { Toaster } from "./ui/toaster";
import { CartProvider } from "../contexts/CartContext";

function Home() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main className="pt-20">
          <Hero />
          <Products />
          <About />
          <Distribution />
          <Contact />
        </main>
        <Footer />
        <Toaster />
      </div>
    </CartProvider>
  );
}

export default Home;