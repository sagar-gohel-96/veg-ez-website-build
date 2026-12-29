"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Leaf,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  detail: string;
  price: number;
  category: string;
  image: string;
  tone: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Everyday Veg Mix",
    detail: "A little bit of everything, already prepped.",
    price: 8.5,
    category: "Everyday Veg Mix",
    image: "photo-1512621776951-a57141f2eefd",
    tone: "sage",
  },
  {
    id: 2,
    name: "Carrot Coins",
    detail: "Washed, peeled & sliced for easy cooking.",
    price: 4.25,
    category: "Cut & Clean Vegetables",
    image: "photo-1445282768818-728615cc910a",
    tone: "orange",
  },
  {
    id: 3,
    name: "Soup Starter",
    detail: "The comforting first step to something warm.",
    price: 6.75,
    category: "Ready-to-Cook Packs",
    image: "photo-1547592180-85f173990554",
    tone: "cream",
  },
  {
    id: 4,
    name: "Kitchen Essentials",
    detail: "The everyday basics, ready when you are.",
    price: 7.0,
    category: "Kitchen Essentials",
    image: "photo-1540420773420-3366772f4999",
    tone: "leaf",
  },
];

const categories = [
  {
    name: "Everyday Veg Mix",
    note: "A head start on the everyday.",
    image: "photo-1512621776951-a57141f2eefd",
    kind: "mix",
  },
  {
    name: "Cut & Clean Vegetables",
    note: "Fresh beginnings, minus the prep.",
    image: "photo-1445282768818-728615cc910a",
    kind: "cut",
  },
  {
    name: "Kitchen Essentials",
    note: "Your familiar favourites, made easy.",
    image: "photo-1540420773420-3366772f4999",
    kind: "essentials",
  },
  {
    name: "Ready-to-Cook Packs",
    note: "A good meal is closer than you think.",
    image: "photo-1547592180-85f173990554",
    kind: "ready",
  },
  {
    name: "Custom Vegetable Packs",
    note: "A little more your way.",
    image: "photo-1540420773420-3366772f4999",
    kind: "custom",
  },
];

const processSteps = [
  [
    "01",
    "Select",
    "We begin with carefully selected fresh vegetables.",
    "/images/process-select.png",
    "Fresh vegetables being selected by hand",
  ],
  [
    "02",
    "Clean",
    "Vegetables are gently washed and prepared.",
    "/images/process-clean.png",
    "Fresh carrots and greens being rinsed",
  ],
  [
    "03",
    "Cut",
    "Cut into convenient shapes and sizes for their intended use.",
    "/images/process-cut.png",
    "Carrots and peppers being sliced on a cutting board",
  ],
  [
    "04",
    "Pack",
    "Prepared vegetables are packed thoughtfully for convenience.",
    "/images/process-pack.png",
    "Fresh-cut vegetables arranged in clear containers",
  ],
  [
    "05",
    "Deliver",
    "Orders are prepared for households and business customers.",
    "/images/process-deliver.png",
    "A box of fresh vegetables being handed over at a home",
  ],
];

const imageAssets: Record<string, string> = {
  "photo-1512621776951-a57141f2eefd": "/images/vegez-mix.jpg",
  "photo-1445282768818-728615cc910a": "/images/vegez-carrots.jpg",
  "photo-1547592180-85f173990554": "/images/vegez-soup.jpg",
  "photo-1540420773420-3366772f4999": "/images/vegez-essentials.jpg",
  "photo-1490645935967-10de6ba17061": "/images/vegez-meal.jpg",
  "photo-1556911220-e15b29be8c8f": "/images/vegez-kitchen.jpg",
};

const imageUrl = (id: string) => imageAssets[id] ?? "/images/vegez-mix.jpg";

export function VegEZStorefront() {
  // Cart state & handlers (commented out)
  // const [cart, setCart] = useState<Record<number, number>>({})
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  // const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  // const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory =
          activeCategory === "All" || product.category === activeCategory;
        const matchesQuery = `${product.name} ${product.detail}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
      }),
    [activeCategory, query],
  );
  // const total = products.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0)

  // const addToCart = (id: number) => setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }))
  // const changeQuantity = (id: number, amount: number) => setCart((current) => {
  //   const next = { ...current, [id]: (current[id] || 0) + amount }
  //   if (next[id] <= 0) delete next[id]
  //   return next
  // })
  const shop = () =>
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="vegez-shell">
      <div className="announcement">
        <span>Good things are growing.</span>
        <span>
          Fresh prep, right at home <ArrowRight size={13} />
        </span>
      </div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="VegEZ home">
          <Image
            src="/vegez-logo.webp"
            alt="VegEZ — Veggies made easy"
            width={300}
            height={152}
            priority
            className="brand-logo"
          />
        </a>
        <nav
          className={`main-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#shop" onClick={() => setMenuOpen(false)}>
            Shop
          </a>
          <a href="#business" onClick={() => setMenuOpen(false)}>
            For businesses
          </a>
          <a href="#story" onClick={() => setMenuOpen(false)}>
            Our story
          </a>
          <a href="#process" onClick={() => setMenuOpen(false)}>
            Our process
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
        <div className="header-actions">
          <button
            className="icon-button search-trigger"
            aria-label="Search products"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={19} />
          </button>
          {/* <button className="cart-trigger" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${count} items`}><ShoppingBag size={18} /><span>Bag</span><b>{count}</b></button> */}
          <button className="button button-green header-cta" onClick={shop}>
            Shop now <ArrowUpRight size={15} />
          </button>
          <button
            className="icon-button menu-trigger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />A little less prep. A lot more life.
          </div>
          <h1>
            Fresh prep.
            <br />
            More time for
            <br />
            <em>what matters.</em>
          </h1>
          <p>
            Fresh-cut, cleaned and packed vegetables, ready for your kitchen.
            Less preparation, more time for life.
          </p>
          <div className="hero-buttons">
            <button className="button button-green" onClick={shop}>
              Shop for home <ArrowRight size={16} />
            </button>
            <a className="button button-outline" href="#business">
              Partner with VegEZ <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-footnote">
            <span className="tiny-leaf">
              <Leaf size={14} />
            </span>{" "}
            A little care, from our prep table to yours.
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <Image
              src="/vegez-hero.png"
              alt="Fresh vegetables prepared in clear containers on a sunlit kitchen counter"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 58vw"
            />
          </div>
          <div className="hero-sticker">
            <span>
              Good food
              <br />
              starts here
            </span>
            <Leaf size={23} />
          </div>
          <div className="hero-caption">
            <span>THE EVERYDAY, MADE EASIER</span>
            <span>FRESH PREP / VEG-EZ</span>
          </div>
          <div className="hero-side-note">
            Made for the way you cook <ArrowDown size={14} />
          </div>
        </div>
        <div className="hero-index">
          <span>01</span>
          <i />
          <span>04</span>
        </div>
      </section>

      <section className="promise-section" id="story">
        <div className="section-kicker">
          A fresher way to get dinner started <span>—</span> OUR PROMISE
        </div>
        <div className="promise-heading">
          <h2>
            Good food starts
            <br />
            with <em>good preparation.</em>
          </h2>
          <p>
            We believe getting a fresh meal on the table should feel like the
            good part—not another thing on the list.
          </p>
        </div>
        <div className="promise-grid">
          <article className="promise-item">
            <span className="promise-icon">
              <Leaf size={23} />
            </span>
            <div>
              <h3>Freshness first</h3>
              <p>
                We start with carefully selected fresh vegetables, chosen for
                the meals you love to make.
              </p>
            </div>
            <span className="promise-number">01</span>
          </article>
          <article className="promise-item">
            <span className="promise-icon orange-icon">
              <Sparkles size={22} />
            </span>
            <div>
              <h3>Prepared with care</h3>
              <p>
                Washed, cut and packed thoughtfully, so the fiddly first steps
                are already taken care of.
              </p>
            </div>
            <span className="promise-number">02</span>
          </article>
          <article className="promise-item">
            <span className="promise-icon">
              <Clock3 size={22} />
            </span>
            <div>
              <h3>Ready for real life</h3>
              <p>
                Less time at the chopping board. More time for the people and
                moments around your table.
              </p>
            </div>
            <span className="promise-number">03</span>
          </article>
        </div>
      </section>

      <section className="category-section" id="categories">
        <div className="section-topline">
          <div>
            <div className="section-kicker">Find your kind of easy</div>
            <h2>
              Make room for <em>more.</em>
            </h2>
          </div>
          <a className="text-link" href="#shop">
            Explore the range <ArrowRight size={16} />
          </a>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <button
              className={`category-card category-${index + 1}`}
              key={category.name}
              onClick={() => {
                setActiveCategory(category.name);
                shop();
              }}
            >
              <span className="category-image">
                <Image
                  src={imageUrl(category.image)}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 90vw, 35vw"
                />
              </span>
              <span className="category-meta">
                <span className="category-number">0{index + 1} / VEG-EZ</span>
                <ArrowUpRight size={18} />
              </span>
              <span className="category-title">{category.name}</span>
              <span className="category-note">{category.note}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="shop-section" id="shop">
        <div className="shop-heading">
          <div>
            <div className="section-kicker">A good place to begin</div>
            <h2>
              Meet your <em>new helpers.</em>
            </h2>
          </div>
          <p>
            A small sample of the VegEZ range.
            <br />
            Made for the everyday meal and everything around it.
          </p>
        </div>
        <div className="shop-toolbar">
          <div
            className="filter-tabs"
            role="group"
            aria-label="Filter products"
          >
            {["All", ...products.map((product) => product.category)].map(
              (tab) => (
                <button
                  key={tab}
                  className={
                    activeCategory === tab ? "filter-tab active" : "filter-tab"
                  }
                  onClick={() => setActiveCategory(tab)}
                >
                  {tab}
                </button>
              ),
            )}
          </div>
          <span className="catalog-note">
            SAMPLE RANGE <span>·</span> {visibleProducts.length} ITEMS
          </span>
        </div>
        {visibleProducts.length ? (
          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <div className={`product-photo product-${product.tone}`}>
                  <Image
                    src={imageUrl(product.image)}
                    alt={`${product.name}, fresh vegetables`}
                    fill
                    sizes="(max-width: 700px) 90vw, 25vw"
                  />
                  <span className="product-label">
                    {index === 0 ? "A VEG-EZ FAVOURITE" : "READY WHEN YOU ARE"}
                  </span>
                  {/* <button className="add-button" aria-label={`Add ${product.name} to bag`} onClick={() => addToCart(product.id)}><Plus size={19} /></button> */}
                </div>
                <div className="product-details">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.detail}</p>
                  </div>
                </div>
                <div className="product-size">
                  Sample listing <span>•</span> Amount to be confirmed
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-results">
            No sample items match that search. Try another word.
          </div>
        )}
        <div className="catalog-disclaimer">
          Preview assortment and pricing shown for design demonstration. Final
          products, pack sizes and prices are to be confirmed.
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="process-top">
          <div className="section-kicker">
            A little thought in every step <span>—</span> OUR PROCESS
          </div>
          <h2>
            From fresh vegetables
            <br />
            to your kitchen, <em>with care.</em>
          </h2>
          <p>
            Every pack has a journey. Here’s a general look at how VegEZ makes
            everyday cooking easier.
          </p>
        </div>
        <div className="process-track">
          <div className="process-line" />
          {processSteps.map(([number, title, detail, image, alt], index) => (
            <article className={`process-step step-${index + 1}`} key={number}>
              <div className="process-marker">
                <span>{number}</span>
                <i />
              </div>
              <div className="process-art">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 760px) 50vw, 18vw"
                />
              </div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
        <p className="process-note">
          <span>*</span> Illustrative overview; specific handling, storage and
          delivery details should reflect VegEZ’s confirmed operations.
        </p>
      </section>

      <section className="campaign-section">
        <article className="campaign-card campaign-main">
          <Image
            src="/images/vegez-balance-ad.png"
            alt="A balance scale pairs a bowl of fresh vegetables with a container of ready-to-cook vegetables"
            fill
            sizes="(max-width: 760px) 100vw, 65vw"
          />
          <div className="campaign-shade" />
          <span className="campaign-label">FRESH FOOD, LESS FUSS</span>
          <h2>
            A better balance.
            <br />
            <em>Less prep, more life.</em>
          </h2>
          <div className="campaign-values" aria-label="VegEZ values">
            <span>
              <Leaf size={13} />
              Fresh vegetables
            </span>
            <span>
              <Clock3 size={13} />
              Less prep
            </span>
            <span>
              <Sparkles size={13} />
              Everyday ease
            </span>
          </div>
          <a href="#shop" className="campaign-link">
            Explore the range <ArrowRight size={16} />
          </a>
        </article>
        <div className="campaign-stack">
          <article className="campaign-card campaign-small">
            <Image
              src={imageUrl("photo-1490645935967-10de6ba17061")}
              alt="Colorful fresh ingredients for a bright meal"
              fill
              sizes="(max-width: 760px) 90vw, 40vw"
            />
            <div className="campaign-shade" />
            <span className="campaign-label">A FRESH START, EVERY DAY</span>
            <h3>
              Your kitchen
              <br />
              deserves a fresh start.
            </h3>
            <a href="#shop" aria-label="Shop fresh kitchen essentials">
              <ArrowUpRight size={18} />
            </a>
          </article>
          <article className="campaign-note">
            <span className="note-spark">
              <Sparkles size={18} />
            </span>
            <p>
              More time for <em>the good part.</em>
            </p>
            <span>VEGEZ / VEGGIES MADE EASY</span>
          </article>
        </div>
      </section>

      <section className="business-section" id="business">
        <div className="business-image">
          <Image
            src={imageUrl("photo-1556911220-e15b29be8c8f")}
            alt="A bright professional kitchen ready for service"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
          <div className="business-image-caption">
            GOOD PREP MAKES ROOM FOR GOOD WORK.
          </div>
        </div>
        <div className="business-copy">
          <div className="section-kicker">For the people who feed people</div>
          <h2>
            Good prep.
            <br />
            <em>Better service.</em>
          </h2>
          <p>
            From cafés and hotels to cloud kitchens and caterers, VegEZ is
            building a simpler way to source fresh-cut vegetables for busy food
            teams.
          </p>
          <ul>
            <li>
              <Check size={16} /> A conversation about your needs
            </li>
            <li>
              <Check size={16} /> Packs shaped around your menu
            </li>
            <li>
              <Check size={16} /> A supply plan to explore together
            </li>
          </ul>
          <a
            className="button button-green"
            href="mailto:hello@vegez.example?subject=VegEZ%20business%20enquiry"
          >
            Let’s talk supply <ArrowUpRight size={16} />
          </a>
          <span className="business-footnote">
            Business offerings and supply details are subject to confirmation.
          </span>
        </div>
      </section>

      <section className="newsletter-section" id="contact">
        <div className="newsletter-leaf">
          <Leaf size={34} />
        </div>
        <div>
          <div className="section-kicker">A little fresh in your inbox</div>
          <h2>
            Good things, <em>occasionally.</em>
          </h2>
          <p>
            Notes from our world, new ideas for your kitchen, and a little
            inspiration for the week ahead.
          </p>
        </div>
        <form
          className="newsletter-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSubscribed(true);
          }}
        >
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Your email address"
            required
          />
          <button type="submit" aria-label="Sign up for VegEZ updates">
            {subscribed ? <Check size={19} /> : <ArrowRight size={19} />}
          </button>
          <span>
            {subscribed
              ? "Thanks for stopping by. Sign-up is a preview only."
              : "Newsletter sign-up is a visual preview only."}
          </span>
        </form>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">
              <Leaf size={22} strokeWidth={2.6} />
            </span>
            <span>
              Veg<span className="brand-ez">EZ</span>
              <small>VEGGIES MADE EASY</small>
            </span>
          </a>
          <p>
            Less prep, more of what matters.
            <br />
            That’s a good place to start.
          </p>
          <a className="back-top" href="#home">
            Back to the top <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 VegEZ. Made for everyday living.</span>
          <div>
            <a href="#story">Our story</a>
            <a href="#process">Our process</a>
            <a href="#contact">Get in touch</a>
          </div>
          <span>Fresh ideas. Easy days.</span>
        </div>
        <div className="footer-preview-note">
          This is a storefront preview. Products, pricing, orders and newsletter
          sign-up are not connected to a live service.
        </div>
      </footer>

      {searchOpen && (
        <div
          className="overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSearchOpen(false);
          }}
        >
          <section
            className="search-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Search sample products"
          >
            <div className="drawer-header">
              <div>
                <span className="section-kicker">FIND YOUR EASY</span>
                <h2>Search the range</h2>
              </div>
              <button
                className="icon-button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <X />
              </button>
            </div>
            <div className="search-input-wrap">
              <Search size={19} />
              <input
                autoFocus
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveCategory("All");
                }}
                placeholder="Try ‘carrots’ or ‘soup’"
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    setSearchOpen(false);
                    shop();
                  }
                }}
              />
            </div>
            <button
              className="button button-green search-results-button"
              onClick={() => {
                setSearchOpen(false);
                shop();
              }}
            >
              Browse {visibleProducts.length} sample items{" "}
              <ArrowRight size={16} />
            </button>
            <p>Sample catalog only. Live product search is not connected.</p>
          </section>
        </div>
      )}

      {/* Cart drawer (commented out)
      {cartOpen && <div className="overlay cart-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}><section className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag"><div className="drawer-header"><div><span className="section-kicker">YOUR LITTLE BAG</span><h2>Looking fresh.</h2></div><button className="icon-button" aria-label="Close bag" onClick={() => setCartOpen(false)}><X /></button></div>{count === 0 ? <div className="empty-cart"><span><ShoppingBag size={29} /></span><h3>Your bag is taking a breather.</h3><p>Let’s find something to make dinner a little easier.</p><button className="button button-green" onClick={() => { setCartOpen(false); shop() }}>Explore the sample range <ArrowRight size={16} /></button></div> : <><div className="cart-lines">{products.filter((product) => cart[product.id]).map((product) => <div className="cart-line" key={product.id}><div className="cart-thumb"><Image src={imageUrl(product.image)} alt="" fill sizes="80px" /></div><div className="cart-line-info"><h3>{product.name}</h3><span>${product.price.toFixed(2)} / sample price</span><div className="quantity-control"><button aria-label={`Remove one ${product.name}`} onClick={() => changeQuantity(product.id, -1)}><Minus size={13} /></button><span>{cart[product.id]}</span><button aria-label={`Add one ${product.name}`} onClick={() => addToCart(product.id)}><Plus size={13} /></button></div></div><b>${(product.price * cart[product.id]).toFixed(2)}</b></div>)}</div><div className="cart-summary"><div><span>Sample subtotal</span><strong>${total.toFixed(2)}</strong></div><p>Checkout and delivery are not connected in this preview.</p><button className="button button-green" onClick={() => setCartOpen(false)}>Continue browsing <ArrowRight size={16} /></button></div></>}</section></div>}
      */}
    </main>
  );
}
