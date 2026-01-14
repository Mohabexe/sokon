import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full flex items-center justify-between px-12 py-6 bg-white z-50">
        <div>
        </div>

      <div className="flex items-center gap-8 text-[12px] uppercase tracking-[0.2em] font-medium text-black">
        <Link href="/" className="hover:text-indian-red transition-colors">Home</Link>
        <Link href="#" className="hover:text-indian-red transition-colors">About Us</Link>
        <Link href="#" className="hover:text-indian-red transition-colors">Our Destinations</Link>
        <Link href="#" className="hover:text-indian-red transition-colors">Be Our Partner</Link>
        <Link href="#" className="hover:text-indian-red transition-colors">Contact</Link>
      </div>
      <button className="bg-indian-red text-black px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-opacity-90 transition-all ">
        Book Now
      </button>
    </nav>
  );
};

export default Navbar;