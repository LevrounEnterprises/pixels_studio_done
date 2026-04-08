export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 font-sans text-sm text-gray-500">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 w-full max-w-7xl mx-auto gap-6 md:gap-4">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <span className="font-bold text-gray-900 text-lg tracking-tight">PixelCraft Studios</span>
          <p>© {new Date().getFullYear()} PixelCraft Studios. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
          <a className="hover:text-primary transition-colors cursor-pointer" href="#">Terms of Service</a>
          <a className="hover:text-primary transition-colors cursor-pointer" href="#">Privacy Policy</a>
          <a className="hover:text-primary transition-colors cursor-pointer" href="#">Instagram</a>
          <a className="hover:text-primary transition-colors cursor-pointer" href="#">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
