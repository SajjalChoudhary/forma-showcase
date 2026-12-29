import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, Sparkles, X } from "lucide-react";
import ProfileCard from "./components/ProfileCard";
import ProductCard from "./components/ProductCard";
import Button from "./components/Button";

const profiles = [
  { name: "Olivia Rhye", role: "Product Designer", location: "Brooklyn, New York", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=90", tone: "lavender", tags: ["UI/UX", "Branding", "Design"], featured: true },
  { name: "Phoenix Baker", role: "Visual Artist", location: "Austin, Texas", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=90", tone: "peach", tags: ["Art", "Creative", "Photo"] },
  { name: "Lana Steiner", role: "Creative Strategist", location: "London, UK", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=90", tone: "mint", tags: ["Strategy", "Content", "Ideas"] }
];

const products = [
  { name: "Arc Ceramic Vase", category: "HOME OBJECTS", price: "48", rating: "4.9", label: "BESTSELLER", image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=90" },
  { name: "Sculptural Table Lamp", category: "LIGHTING", price: "126", rating: "4.8", label: "NEW ARRIVAL", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=90" },
  { name: "Everyday Tote", category: "ACCESSORIES", price: "36", rating: "4.9", label: "", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=90" }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const heroRef = useRef(null);
  const profileRef = useRef(null);
  const productRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", { y: 28, opacity: 0, duration: .8, stagger: .12, ease: "power3.out" });
      gsap.from(".hero-visual", { y: 35, opacity: 0, scale: .96, duration: 1, delay: .25, ease: "power3.out" });
      gsap.from(".section-heading", { y: 24, opacity: 0, duration: .7, scrollTrigger: undefined });
    });
    return () => ctx.revert();
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const visibleProfiles = activeFilter === "All" ? profiles : profiles.filter(p => p.tags.some(t => t.toLowerCase() === activeFilter.toLowerCase()));

  return (
    <div className="site-shell">
      <div className="announcement"><Sparkles size={14} /> A little inspiration for your everyday <span>Explore the collection</span></div>
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Forma home">forma</a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#profiles" onClick={() => setMenuOpen(false)}>Community</a>
          <a href="#products" onClick={() => setMenuOpen(false)}>Shop objects</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our story</a>
        </nav>
        <div className="nav-actions"><button className="nav-cta" onClick={() => goTo("products")}>Explore shop</button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home" ref={heroRef}>
          <div className="hero-copy">
            <div className="kicker"><span className="kicker-line" /> OBJECTS WITH A POINT OF VIEW</div>
            <h1>Make room for<br /><em>beautiful</em> things.</h1>
            <p className="hero-description">Thoughtful people. Considered objects. A collection of little things that make everyday living feel a little more special.</p>
            <div className="hero-buttons"><Button text="Explore collection" color="dark" onClick={() => goTo("products")} /><button className="text-link" onClick={() => goTo("profiles")}>Meet the community</button></div>
            <div className="hero-note"><div className="mini-avatars"><img src={profiles[0].image} alt="" /><img src={profiles[1].image} alt="" /><img src={profiles[2].image} alt="" /></div><span><strong>1,200+</strong> creative minds & counting</span></div>
          </div>
          <div className="hero-visual" aria-label="Decorative interior product arrangement">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="hero-photo"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=95" alt="Warm minimal living room with curated home decor" /></div>
            <div className="floating-note note-top"><span className="note-star">✳</span><div><b>Curated with care</b><small>Thoughtful by design</small></div></div>
            <div className="floating-note note-bottom"><span className="note-icon"><Sparkles size={18} /></span><div><b>Less, but lovely.</b><small>Find your everyday favorite</small></div></div>
            <div className="hero-stamp">EST.<br /><b>2024</b></div>
          </div>
          <button className="scroll-cue" onClick={() => goTo("profiles")}>SCROLL TO EXPLORE</button>
        </section>

        <section className="intro-strip" id="about"><div className="intro-inner"><span>01 / THE PEOPLE</span><p>Good things happen when <em>good people</em> and good ideas come together.</p><span className="intro-aside">A CREATIVE COMMUNITY</span></div></section>

        <section className="section-wrap profiles-section" id="profiles" ref={profileRef}>
          <div className="section-heading">
            <div><div className="kicker"><span className="kicker-line" /> PEOPLE TO KNOW</div><h2>Meet your kind<br />of <em>people.</em></h2></div>
            <div className="section-side"><p>Meet the makers, thinkers and creative spirits behind the things we love.</p><div className="filter-row">{["All", "Design", "Art", "Strategy"].map(f => <button key={f} className={activeFilter === f ? "filter active" : "filter"} onClick={() => setActiveFilter(f)}>{f}</button>)}</div></div>
          </div>
          <div className="profile-grid">{visibleProfiles.map(p => <ProfileCard key={p.name} {...p} />)}</div>
        </section>

        <section className="product-section" id="products" ref={productRef}>
          <div className="section-wrap">
            <div className="product-heading"><div><div className="kicker"><span className="kicker-line" /> THE OBJECT EDIT</div><h2>Little things.<br /><em>Big feeling.</em></h2></div><p>Everyday pieces, chosen for their shape, soul and staying power.</p></div>
            <div className="product-grid">{products.map(p => <ProductCard key={p.name} {...p} />)}</div>
            <div className="shop-bottom"><span>GOOD DESIGN, GOOD ENERGY.</span><Button text="Discover all objects" color="light" onClick={() => window.alert("You've reached the end of this featured collection. More objects coming soon!")} /></div>
          </div>
        </section>
        <section className="closing section-wrap"><div className="closing-orb"><Sparkles size={28} /></div><div className="kicker"><span className="kicker-line" /> A NOTE FROM FORMA</div><h2>Find the things<br />that feel like <em>you.</em></h2><p>Make your everyday a little more intentional. One good find at a time.</p><Button text="Back to the top" color="dark" onClick={() => goTo("home")} /></section>
      </main>
      <footer><a className="brand footer-brand" href="#home">forma</a><span>© 2026 FORMA STUDIO</span><span>MADE FOR THE EVERYDAY.</span></footer>
    </div>
  );
}