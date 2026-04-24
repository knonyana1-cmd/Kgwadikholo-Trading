import { Facebook, Linkedin, Twitter } from 'lucide-react';

export default function SocialMediaLinks() {
  return (
    <div className="flex gap-4 mt-6">
      <a 
        href="https://facebook.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-power-red transition-all"
        aria-label="Facebook"
      >
        <Facebook className="w-5 h-5" />
      </a>
      <a 
        href="https://linkedin.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-power-red transition-all"
        aria-label="LinkedIn"
      >
        <Linkedin className="w-5 h-5" />
      </a>
      <a 
        href="https://twitter.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-power-red transition-all"
        aria-label="Twitter"
      >
        <Twitter className="w-5 h-5" />
      </a>
    </div>
  );
}
