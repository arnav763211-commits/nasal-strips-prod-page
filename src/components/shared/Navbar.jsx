import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > window.innerHeight * 0.8) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <nav
                className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-[400ms] ease-in-out rounded-full flex items-center justify-between px-6 py-3 w-[calc(100%-3rem)] max-w-[900px] ${isScrolled
                    ? 'bg-primary/70 backdrop-blur-[20px] border border-accent/20 text-white'
                    : 'bg-transparent border border-transparent text-text-light'
                    }`}
            >
                <div className="flex items-center gap-2">
                    <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
                        <path d="M0 8 Q3 2, 6 8 Q9 14, 12 8 Q15 2, 18 8 Q21 14, 24 8"
                            stroke="#7B61FF" strokeWidth="1.5" fill="none" strokeLinecap="round" className="opacity-80">
                            <animate attributeName="stroke-dashoffset" from="48" to="0"
                                dur="3s" repeatCount="indefinite" />
                            <animate attributeName="stroke-dasharray" from="0 48" to="48 0"
                                dur="3s" repeatCount="indefinite" />
                        </path>
                    </svg>
                    <span className="font-sora font-bold tracking-[0.15em] uppercase text-sm">ELEVAIR</span>
                </div>

                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="font-sora text-sm text-text-light/80 hover:text-text-light hover:-translate-y-[1px] transition-transform">Home</Link>
                    <Link to="/science" className="font-sora text-sm text-text-light/80 hover:text-text-light hover:-translate-y-[1px] transition-transform">Science</Link>
                    <Link to="/catalog" className="font-sora text-sm text-text-light/80 hover:text-text-light hover:-translate-y-[1px] transition-transform">Products</Link>
                    <Link to="/reviews" className="font-sora text-sm text-text-light/80 hover:text-text-light hover:-translate-y-[1px] transition-transform">Reviews</Link>
                </div>

                <Link to="/catalog" className="hidden md:inline-block bg-accent text-white font-sora font-semibold text-sm px-6 py-2 rounded-full plasma-glow magnetic-button text-center">
                    Shop Now
                </Link>

                <button
                    className="md:hidden text-text-light p-1"
                    onClick={() => setIsMobileMenuOpen(true)}
                >
                    <Menu size={24} />
                </button>
            </nav>

            {isMobileMenuOpen && (
                <div className="fixed inset-0 bg-primary/95 backdrop-blur-xl z-[200] flex flex-col items-center justify-center">
                    <button
                        className="absolute top-8 right-8 text-text-light p-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <X size={32} />
                    </button>
                    <div className="flex flex-col gap-8 text-center">
                        <Link to="/" className="font-sora text-2xl text-text-light" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                        <Link to="/science" className="font-sora text-2xl text-text-light" onClick={() => setIsMobileMenuOpen(false)}>Science</Link>
                        <Link to="/catalog" className="font-sora text-2xl text-text-light" onClick={() => setIsMobileMenuOpen(false)}>Products</Link>
                        <Link to="/reviews" className="font-sora text-2xl text-text-light" onClick={() => setIsMobileMenuOpen(false)}>Reviews</Link>
                        <Link to="/catalog" onClick={() => setIsMobileMenuOpen(false)} className="bg-accent text-white font-sora font-semibold text-xl px-10 py-4 rounded-full plasma-glow mt-4 inline-block">
                            Shop Now
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}
