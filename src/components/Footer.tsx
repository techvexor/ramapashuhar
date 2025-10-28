import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Rama Pashu Aahar</h3>
                <p className="text-xs text-slate-400">Premium Animal Nutrition</p>
              </div>
            </div>
            <p className="text-sm text-slate-400">
              Delivering excellence in animal nutrition for over 25 years. 
              Your trusted partner in sustainable farming.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection("products")} className="text-sm text-slate-400 hover:text-primary transition-colors">
                  Products
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("about")} className="text-sm text-slate-400 hover:text-primary transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("distribution")} className="text-sm text-slate-400 hover:text-primary transition-colors">
                  Distribution Network
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("contact")} className="text-sm text-slate-400 hover:text-primary transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-lg mb-4">Our Products</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Cattle Feed</li>
              <li>Poultry Feed</li>
              <li>Goat & Sheep Feed</li>
              <li>Buffalo Feed</li>
              <li>Calf Starter</li>
              <li>Broiler Feed</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white mb-1">Main Office:</p>
                  <p>Siyana Road, Bulandshahr-203001, U.P, India</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white mb-1">Corporate Office:</p>
                  <p>A-179, Sector 136, Noida-201304, U.P, India</p>
                </div>
              </li>
              <li className="flex items-center space-x-3 text-sm text-slate-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 8006994419</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-slate-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 9761924912</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-slate-400">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="break-all">maketingsalessrg1@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-slate-400 text-center md:text-left">
              <p>© 2024 Rama Pashu Aahar. All rights reserved.</p>
              <p className="mt-1">GSTIN: 09AACCR1144B1ZW</p>
            </div>
            <div className="flex space-x-6 text-sm text-slate-400">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}