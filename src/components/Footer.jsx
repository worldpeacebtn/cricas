import { Mail, Phone, MapPin, Scale } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black/40 border-t border-cyan-500/30 py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center">
              <Scale className="mr-2 w-5 h-5" />
              Criminal Investigation Unit
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <Mail className="mr-3 w-4 h-4 text-cyan-400" />
                <span>investigations@lawenforcement.gov</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="mr-3 w-4 h-4 text-cyan-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin className="mr-3 w-4 h-4 text-cyan-400" />
                <span>Federal Investigation Bureau</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-cyan-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#case" className="text-gray-300 hover:text-cyan-300 transition-colors">Case Overview</a></li>
              <li><a href="#incidents" className="text-gray-300 hover:text-cyan-300 transition-colors">Incidents</a></li>
              <li><a href="#timeline" className="text-gray-300 hover:text-cyan-300 transition-colors">Timeline</a></li>
              <li><a href="#profiles" className="text-gray-300 hover:text-cyan-300 transition-colors">Profiles</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xl font-semibold text-cyan-400 mb-4">Legal Notice</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              This investigation is conducted under federal authority. 
              All evidence and information presented are subject to legal confidentiality. 
              Unauthorized disclosure is prohibited by law.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Criminal Investigation Unit. All rights reserved. | Case #{" "}
            <span className="text-cyan-400 font-mono">CC-2024-001</span>
          </p>
        </div>
      </div>
    </footer>
  );
}