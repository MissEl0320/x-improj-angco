export default function Footer() {
  const links = [
    "About", 
    "Download the X app", 
    "Grok", 
    "Help Center", 
    "Terms of Service", 
    "Privacy Policy", 
    "Cookie Policy", 
    "Accessibility", 
    "Ads info", 
    "Blog", 
    "Careers", 
    "Brand Resources", 
    "Advertising", 
    "Marketing", 
    "X for Business", 
    "Developers", 
    "Directory", 
    "Settings",
    "© 2026 X Corp.",
  ];

  return (
    <footer className="w-full py-4 bg-white">
      <nav className="flex flex-wrap justify-center items-center px-6 text-[12px] text-[#536471]">
        {links.map((link, index) => (
          <div key={link} className="flex items-center">
            <a 
              href="#" 
              className="hover:underline whitespace-nowrap leading-loose px-2"
            >
              {link}
            </a>

            {index !== links.length - 1 && (
              <span className="text-[#536471] font-light hidden sm:inline">|</span>
            )}
          </div>
        ))}
      </nav>
    </footer>
  );
}