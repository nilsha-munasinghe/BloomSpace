import { useMemo, useState } from "react";
import heroImage from "./assets/bloomspace-hero.png";

type Tab = "home" | "explore" | "favorites" | "cart" | "profile";
type IconName =
  | "home" | "grid" | "heart" | "bag" | "user" | "search" | "bell"
  | "arrow" | "star" | "plus" | "minus" | "camera" | "upload" | "sun"
  | "drop" | "map" | "chevron" | "gift" | "sparkle" | "check" | "close";

const images = {
  roses: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85",
  tulips: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=85",
  peonies: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=85",
  plant: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=85",
  wedding: "https://images.unsplash.com/photo-1507501336603-6e31db2be093?auto=format&fit=crop&w=900&q=85",
  orchids: "https://images.unsplash.com/photo-1528357136257-0c25517acfea?auto=format&fit=crop&w=900&q=85",
};

const products = [
  { id: 1, name: "Blushing Garden", type: "Rose & ranunculus bouquet", price: 78, rating: 4.9, image: images.roses },
  { id: 2, name: "Spring Whisper", type: "Pink tulip arrangement", price: 54, rating: 4.8, image: images.tulips },
  { id: 3, name: "Cloud Peonies", type: "Seasonal peony bouquet", price: 86, rating: 5.0, image: images.peonies },
  { id: 4, name: "Verdant Muse", type: "Potted monstera plant", price: 42, rating: 4.7, image: images.plant },
];

const categories = [
  ["Birthday", "A little joy", "✦", "#F6D9DF"],
  ["Romance", "Say it softly", "♡", "#F0CDC6"],
  ["Wedding", "Forever florals", "◌", "#DDE7D8"],
  ["Indoor plants", "Living beauty", "⌁", "#D3E0D0"],
  ["Graduation", "Proud moments", "◇", "#F7E4BE"],
  ["Anniversary", "Love, renewed", "∞", "#F1D9D2"],
  ["Ornamental", "Rare beauty", "❋", "#DCE7E1"],
  ["Gift boxes", "Thoughtfully paired", "□", "#E8DDD0"],
];

function Icon({ name, size = 20, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    bag: <><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    arrow: <><path d="m9 18 6-6-6-6"/></>,
    star: <path d="m12 2 3 6 6.5 1-4.7 4.6 1.1 6.4-5.9-3.1L6.1 20l1.1-6.4L2.5 9 9 8l3-6Z"/>,
    plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    camera: <><path d="M4 7h4l2-3h4l2 3h4v13H4V7Z"/><circle cx="12" cy="13" r="4"/></>,
    upload: <><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 18v3h16v-3"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    drop: <path d="M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13Z"/>,
    map: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    gift: <><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8H8.5A2.5 2.5 0 1 1 11 5.5L12 8Zm0 0h3.5A2.5 2.5 0 1 0 13 5.5L12 8Z"/></>,
    sparkle: <><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    close: <><path d="m6 6 12 12"/><path d="m18 6-12 12"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function SectionTitle({ title, action = "See all" }: { title: string; action?: string }) {
  return <div className="section-title"><h2>{title}</h2><button>{action} <Icon name="arrow" size={14}/></button></div>;
}

function ProductCard({ product, favorite, onFavorite, onOpen }: {
  product: typeof products[number]; favorite: boolean; onFavorite: () => void; onOpen: () => void;
}) {
  return <article className="product-card">
    <div className="product-image" onClick={onOpen}>
      <img src={product.image} alt={product.name}/>
      <button className={`heart-button ${favorite ? "active" : ""}`} onClick={(e) => { e.stopPropagation(); onFavorite(); }} aria-label="Favorite">
        <Icon name="heart" size={17} filled={favorite}/>
      </button>
      {product.id === 1 && <span className="mini-tag">Bestseller</span>}
    </div>
    <button className="product-copy" onClick={onOpen}>
      <span className="rating"><Icon name="star" size={12} filled/> {product.rating}</span>
      <h3>{product.name}</h3>
      <p>{product.type}</p>
      <strong>${product.price}</strong>
    </button>
  </article>;
}

function Header({ title, subtitle, onBack }: { title: string; subtitle?: string; onBack?: () => void }) {
  return <header className="screen-header">
    {onBack && <button className="round-button" onClick={onBack}><span className="back-arrow">←</span></button>}
    <div><p>{subtitle}</p><h1>{title}</h1></div>
    <button className="round-button"><Icon name="bell" size={19}/><span className="notification-dot"/></button>
  </header>;
}

function Home({ favorites, toggleFavorite, openProduct, setTab }: {
  favorites: number[]; toggleFavorite: (id: number) => void; openProduct: (id: number) => void; setTab: (tab: Tab) => void;
}) {
  return <div className="screen home-screen">
    <header className="home-header">
      <div className="brand"><span className="brand-mark">B</span><div><b>BloomSpace</b><small>BOTANICAL ATELIER</small></div></div>
      <button className="round-button"><Icon name="bell" size={19}/><span className="notification-dot"/></button>
    </header>
    <div className="welcome"><p>Good morning, Amelia</p><h1>Flowers that make<br/><em>every moment bloom.</em></h1></div>
    <button className="search-bar" onClick={() => setTab("explore")}><Icon name="search" size={19}/><span>Search flowers, plants & gifts</span><i>⌘ K</i></button>
    <section className="hero-card">
      <img src={heroImage} alt="Blush rose and ranunculus bouquet"/>
      <div className="hero-overlay">
        <span className="eyebrow">THE SPRING EDIT</span>
        <h2>Soft moments,<br/>beautifully arranged.</h2>
        <p>Fresh seasonal stems, thoughtfully gathered.</p>
        <button onClick={() => openProduct(1)}>Shop the edit <Icon name="arrow" size={15}/></button>
      </div>
      <div className="hero-dots"><i/><i className="active"/><i/></div>
    </section>
    <section className="content-section">
      <SectionTitle title="Shop by occasion"/>
      <div className="category-row">
        {categories.slice(0, 4).map(([name, sub, icon, color]) =>
          <button className="category-card" key={name} onClick={() => setTab("explore")} style={{ background: color }}>
            <span>{icon}</span><b>{name}</b><small>{sub}</small>
          </button>
        )}
      </div>
    </section>
    <section className="care-card">
      <div className="weather-icon"><Icon name="sun" size={25}/></div>
      <div><span>FLOWER CARE • TODAY</span><h3>A warm, bright day</h3><p>Move your bouquet away from direct sun and top up its water.</p></div>
      <button onClick={() => setTab("explore")}><Icon name="arrow" size={16}/></button>
    </section>
    <section className="content-section">
      <SectionTitle title="Loved this week"/>
      <div className="product-grid">
        {products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} favorite={favorites.includes(p.id)} onFavorite={() => toggleFavorite(p.id)} onOpen={() => openProduct(p.id)}/>)}
      </div>
    </section>
    <section className="occasion-banner">
      <img src={images.wedding} alt="Wedding flowers"/>
      <div><span>CELEBRATE BEAUTIFULLY</span><h2>Florals for life's<br/>unforgettable days.</h2><button onClick={() => setTab("explore")}>Explore occasions</button></div>
    </section>
    <div className="newsletter"><Icon name="sparkle"/><h2>A little bloom in your inbox</h2><p>Care tips, new arrivals and private offers.</p><button>Join Bloom Notes</button></div>
  </div>;
}

function Explore({ openProduct }: { openProduct: (id: number) => void }) {
  const [identify, setIdentify] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [saved, setSaved] = useState<number[]>([]);
  const filters = ["All", "Bouquets", "Roses", "Seasonal", "Plants"];
  const visibleProducts = products.filter((product) => {
    const matchesQuery = `${product.name} ${product.type}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter =
      filter === "All" ||
      (filter === "Bouquets" && product.id !== 4) ||
      (filter === "Roses" && product.id === 1) ||
      (filter === "Seasonal" && [2, 3].includes(product.id)) ||
      (filter === "Plants" && product.id === 4);
    return matchesQuery && matchesFilter;
  });
  return <div className="screen">
    <Header title="Explore" subtitle="DISCOVER BLOOMSPACE"/>
    <div className="explore-search">
      <div><Icon name="search" size={19}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search flowers, plants & gifts"/></div>
      <button aria-label="Open filters"><span/><span/><span/></button>
    </div>
    <section className="explore-categories">
      <SectionTitle title="Shop by category" action="See all"/>
      <div className="category-bubbles">
        {categories.slice(0, 6).map(([name, , icon, color], index) =>
          <button key={name}>
            <span style={{ background: color }}>{index === 0 ? <img src={images.roses} alt=""/> : index === 1 ? <img src={images.tulips} alt=""/> : index === 4 ? <img src={images.peonies} alt=""/> : icon}</span>
            <b>{name}</b>
          </button>
        )}
      </div>
    </section>
    <section className="explore-products">
      <div className="explore-products-head">
        <div><span>FRESHLY CURATED</span><h2>Find your perfect bloom</h2></div>
        <button>Sort <span>↕</span></button>
      </div>
      <div className="filter-row">
        {filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <p className="result-count">{visibleProducts.length} arrangements</p>
      {visibleProducts.length ? <div className="product-grid explore-grid">
        {visibleProducts.map((product) => <ProductCard key={product.id} product={product} favorite={saved.includes(product.id)} onFavorite={() => setSaved((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id])} onOpen={() => openProduct(product.id)}/>)}
      </div> : <div className="no-results"><span>❋</span><h3>No blooms found</h3><p>Try another search or explore all of our flowers.</p><button onClick={() => { setQuery(""); setFilter("All"); }}>View all flowers</button></div>}
    </section>
    <section className="botanist-banner">
      <img src={images.orchids} alt="Delicate white orchid"/>
      <div>
        <span>SMART BOTANIST</span>
        <h2>Curious about a flower?</h2>
        <p>Snap a photo to identify it and learn how to help it flourish.</p>
        <button onClick={() => setIdentify(true)}><Icon name="camera" size={15}/> Identify a flower</button>
      </div>
    </section>
    <section className="explore-services">
      <SectionTitle title="Made for your moment" action="Our services"/>
      <div>
        <button><img src={images.wedding} alt="Wedding flower styling"/><span><small>BESPOKE FLORALS</small><b>Weddings & events</b></span><Icon name="arrow" size={16}/></button>
        <button><img src={images.roses} alt="Custom rose bouquet"/><span><small>CREATED FOR YOU</small><b>Custom bouquets</b></span><Icon name="arrow" size={16}/></button>
      </div>
    </section>
    {identify && <div className="modal-overlay">
      <div className="identify-modal">
        <div className="modal-handle"/>
        <button className="modal-close" onClick={() => setIdentify(false)}><Icon name="close"/></button>
        <span className="eyebrow">BLOOM IDENTIFY</span><h2>Meet your flower</h2><p>Capture a clear photo in natural light, or choose one from your library.</p>
        <div className="camera-frame"><Icon name="camera" size={38}/><span>Position the flower in the frame</span><i/><i/><i/><i/></div>
        <div className="capture-actions"><button><Icon name="upload"/> Upload photo</button><button className="primary"><Icon name="camera"/> Open camera</button></div>
        <div className="example-result"><img src={images.orchids}/><div><small>RECENTLY IDENTIFIED</small><b>Phalaenopsis Orchid</b><p>Bright, indirect light · Water weekly</p></div><Icon name="chevron"/></div>
      </div>
    </div>}
  </div>;
}

function ProductDetail({ productId, favorite, onFavorite, onBack, addToCart, openRelated }: {
  productId: number; favorite: boolean; onFavorite: () => void; onBack: () => void; addToCart: (id: number) => void; openRelated: (id: number) => void;
}) {
  const p = products.find(x => x.id === productId)!;
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("Signature");
  const [color, setColor] = useState("Blush");
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [careOpen, setCareOpen] = useState(true);
  const gallery = [p.image, ...products.filter((item) => item.id !== p.id).map((item) => item.image)].slice(0, 4);
  const colorOptions = [
    { name:"Blush", value:"#e8b9bd" },
    { name:"Ivory", value:"#f2e7d7" },
    { name:"Lilac", value:"#d7c3dc" },
    { name:"Apricot", value:"#f4c98c" },
  ];
  const sizeOptions = [
    { name:"Petite", stems:12, extra:-12 },
    { name:"Signature", stems:18, extra:0 },
    { name:"Grand", stems:24, extra:24 },
  ];
  const unitPrice = p.price + (sizeOptions.find((option) => option.name === size)?.extra ?? 0);
  return <div className="screen detail-screen">
    <div className="detail-image">
      <img src={gallery[galleryIndex]} alt={`${p.name} view ${galleryIndex + 1}`}/>
      <button className="detail-back" onClick={onBack} aria-label="Go back">←</button>
      <button className={`detail-fav ${favorite ? "active" : ""}`} onClick={onFavorite} aria-label={favorite ? "Remove from favorites" : "Add to favorites"}><Icon name="heart" filled={favorite}/></button>
      <div className="detail-thumbnails">{gallery.map((image,index)=><button key={image} className={galleryIndex===index?"active":""} onClick={()=>setGalleryIndex(index)}><img src={image} alt=""/></button>)}</div>
      <div className="image-count">{galleryIndex + 1} / {gallery.length}</div>
    </div>
    <div className="detail-content">
      <div className="detail-kicker"><span className="eyebrow">THE SIGNATURE COLLECTION</span><span>FRESHLY MADE</span></div>
      <div className="detail-title"><h1>{p.name}</h1><strong>${unitPrice}</strong></div>
      <div className="detail-rating"><span><Icon name="star" size={13} filled/> {p.rating}</span><b>128 reviews</b><i/> <span>Free next-day delivery</span></div>
      <p className="description">A poetic gathering of garden roses, ranunculus and seasonal stems in soft blush tones. Each bouquet is hand-tied by our floral artists, finished with eucalyptus, and wrapped in signature ivory paper.</p>
      <div className="option"><label>Choose your palette <b>{color}</b></label><div className="swatches">{colorOptions.map((option)=><button key={option.name} aria-label={option.name} className={color===option.name?"selected":""} onClick={()=>setColor(option.name)} style={{background:option.value}}><i/></button>)}</div></div>
      <div className="option"><label>Bouquet size <b>{size}</b></label><div className="size-options">{sizeOptions.map((option)=><button className={size===option.name?"selected":""} onClick={()=>setSize(option.name)} key={option.name}>{option.name}<small>{option.stems} stems {option.extra > 0 ? `· +$${option.extra}` : option.extra < 0 ? `· –$${Math.abs(option.extra)}` : ""}</small></button>)}</div></div>
      <div className={`care-section ${careOpen?"open":""}`}>
        <button className="care-heading" onClick={()=>setCareOpen(!careOpen)}><span><Icon name="sparkle" size={17}/> Flower care</span><b>{careOpen?"−":"+"}</b></button>
        {careOpen && <><p>Trim stems at an angle before placing in fresh water. Keep your bouquet in a cool room for a longer, more beautiful bloom.</p><div className="care-notes"><div><span><Icon name="drop"/></span><p><b>Fresh water</b><small>Refresh every 2 days</small></p></div><div><span><Icon name="sun"/></span><p><b>Soft light</b><small>Avoid direct sunshine</small></p></div></div></>}
      </div>
      <div className="detail-footer">
        <div className="stepper"><button onClick={()=>setQuantity(Math.max(1,quantity-1))}><Icon name="minus" size={15}/></button><b>{quantity}</b><button onClick={()=>setQuantity(quantity+1)}><Icon name="plus" size={15}/></button></div>
        <button className="add-button" onClick={()=>addToCart(p.id)}><Icon name="bag" size={18}/> Add to bag · ${unitPrice*quantity}</button>
      </div>
      <div className="delivery-line"><Icon name="gift" size={16}/><p><b>Complimentary hand delivery</b><small>Order by 2 PM for delivery tomorrow</small></p></div>
      <section className="related"><SectionTitle title="You may also love" action="More blooms"/><div className="product-grid">{products.filter(x=>x.id!==p.id).slice(0,2).map(x=><ProductCard key={x.id} product={x} favorite={false} onFavorite={()=>{}} onOpen={()=>{setGalleryIndex(0);setQuantity(1);openRelated(x.id);}}/>)}</div></section>
    </div>
  </div>;
}

function Favorites({ favorites, toggleFavorite, openProduct, setTab }: { favorites:number[]; toggleFavorite:(id:number)=>void; openProduct:(id:number)=>void; setTab:(t:Tab)=>void }) {
  const items = products.filter(p=>favorites.includes(p.id));
  return <div className="screen favorites-screen"><Header title="Saved blooms" subtitle="YOUR PRIVATE GARDEN"/>
    {items.length ? <>
      <section className="favorites-lead">
        <span>HANDPICKED BY YOU</span>
        <h2>A collection of things<br/><em>you love.</em></h2>
        <p>Keep your favorite flowers close and return whenever the moment feels right.</p>
      </section>
      <div className="favorites-toolbar">
        <p><b>{items.length}</b> {items.length === 1 ? "favorite" : "favorites"}</p>
        <button>Recently saved <span>⌄</span></button>
      </div>
      <div className="favorite-grid product-grid">{items.map(p=><ProductCard key={p.id} product={p} favorite onFavorite={()=>toggleFavorite(p.id)} onOpen={()=>openProduct(p.id)}/>)}</div>
      <section className="favorites-note"><Icon name="sparkle" size={18}/><div><b>Your garden, remembered</b><p>We’ll keep your saved blooms here until you’re ready.</p></div></section>
    </> :
    <div className="favorites-empty">
      <div className="empty-bouquet">
        <span className="empty-orbit"/>
        <img src={images.peonies} alt="Soft pink peonies"/>
        <i><Icon name="heart" size={18} filled/></i>
        <b>❋</b>
      </div>
      <span className="eyebrow">YOUR WISHLIST</span>
      <h2>Let your favorites<br/><em>take root.</em></h2>
      <p>Save the flowers and plants that speak to you. They’ll be waiting here whenever you return.</p>
      <button onClick={()=>setTab("explore")}>Explore flowers <Icon name="arrow" size={15}/></button>
    </div>}
  </div>;
}

function Cart({ cart, setCart, checkout, setCheckout }: { cart:number[]; setCart:(v:number[])=>void; checkout:boolean; setCheckout:(v:boolean)=>void }) {
  const items = products.filter(p=>cart.includes(p.id));
  const subtotal = items.reduce((n,p)=>n+p.price,0);
  if (checkout) return <div className="screen checkout-screen"><Header title="Checkout" subtitle="SECURE & SIMPLE" onBack={()=>setCheckout(false)}/>
    <div className="checkout-steps"><span className="active">1</span><i/><span>2</span><i/><span>3</span></div>
    <section className="checkout-block"><div className="block-title"><h3>Delivery address</h3><button>Change</button></div><div className="address-card"><Icon name="map"/><div><b>Home</b><p>22 Magnolia Lane<br/>San Francisco, CA 94118</p></div><Icon name="check"/></div></section>
    <section className="checkout-block"><div className="block-title"><h3>Delivery moment</h3><button>Change</button></div><div className="delivery-slots"><button className="selected"><b>Tomorrow</b><small>9 AM – 12 PM</small></button><button><b>Tomorrow</b><small>2 PM – 5 PM</small></button></div></section>
    <section className="checkout-block"><div className="block-title"><h3>Payment</h3><button>Change</button></div><div className="payment-card"><b>VISA</b><span>•••• 4281</span><small>Expires 09/28</small><Icon name="check"/></div></section>
    <section className="gift-note"><Icon name="gift"/><div><b>Add a complimentary note</b><p>Make their delivery extra personal.</p></div><Icon name="plus"/></section>
    <div className="order-summary"><h3>Order summary</h3><p><span>Flowers</span><b>${subtotal}</b></p><p><span>Hand delivery</span><b>Complimentary</b></p><p className="total"><span>Total</span><b>${subtotal}</b></p></div>
    <button className="place-order" onClick={()=>{setCart([]);setCheckout(false);}}>Place order · ${subtotal}</button>
  </div>;
  return <div className="screen cart-screen"><Header title="Your bag" subtitle={`${items.length} ${items.length===1?"ITEM":"ITEMS"}`}/>
    {items.length ? <><div className="cart-items">{items.map(p=><article key={p.id}><img src={p.image}/><div><small>FRESHLY MADE</small><h3>{p.name}</h3><p>Signature · Blush</p><div className="cart-stepper"><button>−</button><b>1</b><button>+</button></div></div><div className="cart-price"><b>${p.price}</b><button onClick={()=>setCart(cart.filter(id=>id!==p.id))}><Icon name="close" size={16}/></button></div></article>)}</div>
      <div className="delivery-promise"><Icon name="gift"/><div><b>Hand-delivered with care</b><p>Complimentary delivery on your order</p></div></div>
      <div className="promo"><span>Gift card or promo code</span><button>Apply</button></div>
      <div className="cart-total"><p><span>Subtotal</span><b>${subtotal}</b></p><p><span>Delivery</span><b>Free</b></p><hr/><p className="total"><span>Total</span><b>${subtotal}</b></p></div>
      <button className="checkout-button" onClick={()=>setCheckout(true)}>Continue to checkout <Icon name="arrow"/></button>
    </> : <div className="empty-state"><div><Icon name="bag" size={34}/></div><h2>Your bag is waiting</h2><p>Fill it with fresh flowers, living greens and thoughtful gifts.</p></div>}
  </div>;
}

function Profile({ dark, setDark }: { dark:boolean; setDark:(v:boolean)=>void }) {
  const [editing, setEditing] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [signedIn, setSignedIn] = useState(true);
  const [panel, setPanel] = useState<"orders"|"addresses"|"help"|"about"|null>(null);
  const [name, setName] = useState("Amelia Moore");
  const [email, setEmail] = useState("amelia@bloommail.com");
  const panelContent = {
    orders: { eyebrow:"MY ORDERS", title:"Your recent blooms", copy:"Follow every bouquet from our worktable to your door.", detail:"Order #BS-1048 · Arriving tomorrow" },
    addresses: { eyebrow:"SAVED ADDRESSES", title:"Where flowers find you", copy:"Your preferred delivery places, kept securely for an effortless checkout.", detail:"Home · 22 Magnolia Lane, San Francisco" },
    help: { eyebrow:"HERE TO HELP", title:"How can we help?", copy:"Our floral concierge is available every day from 8 AM to 8 PM.", detail:"Chat with our floral concierge" },
    about: { eyebrow:"OUR STORY", title:"Beauty, thoughtfully grown", copy:"BloomSpace brings together independent growers and floral artists to make everyday moments feel remarkable.", detail:"Designed with care · Est. 2024" },
  };
  return <div className="screen profile-screen">
    <Header title="My space" subtitle="BLOOMSPACE MEMBER"/>
    {signedIn ? <>
      <section className="profile-identity">
        <div className="avatar">AM<span>✦</span></div>
        <div><span>ROSE TIER MEMBER</span><h2>{name}</h2><p>{email}</p></div>
        <button onClick={()=>setEditing(true)}>Edit</button>
      </section>
      <section className="rewards"><div><span>YOUR PETALS</span><b>1,240</b><small>760 until your next reward</small></div><div className="reward-flower">B</div><div className="progress"><i/></div></section>
      <section className="profile-quick">
        <button onClick={()=>setPanel("orders")}><span><Icon name="bag" size={19}/></span><div><b>My Orders</b><small>Track & revisit</small></div><Icon name="arrow" size={15}/></button>
        <button onClick={()=>setPanel("addresses")}><span><Icon name="map" size={19}/></span><div><b>My Addresses</b><small>2 saved places</small></div><Icon name="arrow" size={15}/></button>
      </section>
      <h3 className="settings-title">Preferences</h3>
      <div className="settings-list profile-settings">
        <button onClick={()=>setNotifications(!notifications)}><span><Icon name="bell"/></span><div><b>Notifications</b><small>{notifications?"Order updates, care tips & offers":"Notifications are paused"}</small></div><i className={`toggle ${notifications?"on":""}`}><em/></i></button>
        <button onClick={()=>setDark(!dark)}><span><Icon name={dark?"sparkle":"sun"}/></span><div><b>Appearance</b><small>{dark?"Dark mode":"Light mode"}</small></div><i className={`toggle ${dark?"on":""}`}><em/></i></button>
      </div>
      <h3 className="settings-title">BloomSpace</h3>
      <div className="settings-list profile-settings">
        <button onClick={()=>setPanel("help")}><span><Icon name="heart"/></span><div><b>Help & support</b><small>Chat with our floral concierge</small></div><Icon name="chevron" size={17}/></button>
        <button onClick={()=>setPanel("about")}><span><Icon name="sparkle"/></span><div><b>About BloomSpace</b><small>Our flowers, growers & story</small></div><Icon name="chevron" size={17}/></button>
      </div>
      <button className="logout-button" onClick={()=>setSignedIn(false)}><span><Icon name="user" size={17}/></span>Log out</button>
    </> : <div className="profile-signed-out"><div><Icon name="user" size={29}/></div><span className="eyebrow">UNTIL NEXT TIME</span><h2>You’re all signed out.</h2><p>Your saved blooms and Petal Club rewards will be here when you return.</p><button onClick={()=>setSignedIn(true)}>Sign back in</button></div>}
    <footer className="profile-footer"><div className="brand"><span className="brand-mark">B</span><div><b>BloomSpace</b><small>BOTANICAL ATELIER</small></div></div><p>Made with care for people who love flowers.</p></footer>
    {editing && <div className="modal-overlay"><div className="profile-modal">
      <div className="modal-handle"/><button className="modal-close" onClick={()=>setEditing(false)}><Icon name="close"/></button>
      <span className="eyebrow">PERSONAL DETAILS</span><h2>Edit your profile</h2><p>Keep your details fresh, just like your flowers.</p>
      <label>Full name<input value={name} onChange={(event)=>setName(event.target.value)}/></label>
      <label>Email address<input type="email" value={email} onChange={(event)=>setEmail(event.target.value)}/></label>
      <button className="profile-save" onClick={()=>setEditing(false)}>Save changes</button>
    </div></div>}
    {panel && <div className="modal-overlay"><div className="profile-modal profile-info-modal">
      <div className="modal-handle"/><button className="modal-close" onClick={()=>setPanel(null)}><Icon name="close"/></button>
      <span className="eyebrow">{panelContent[panel].eyebrow}</span><h2>{panelContent[panel].title}</h2><p>{panelContent[panel].copy}</p>
      <div className="profile-panel-detail"><span><Icon name={panel==="orders"?"bag":panel==="addresses"?"map":panel==="help"?"heart":"sparkle"}/></span><div><b>{panelContent[panel].detail}</b><small>{panel==="orders"?"Hand-tied · Blushing Garden":panel==="addresses"?"Primary delivery address":panel==="help"?"Usually replies in under 2 minutes":"Flowers for life’s meaningful moments"}</small></div><Icon name="chevron" size={16}/></div>
      <button className="profile-save" onClick={()=>setPanel(null)}>{panel==="help"?"Start a conversation":"Done"}</button>
    </div></div>}
  </div>;
}

function Nav({ tab, setTab, cartCount }: { tab:Tab; setTab:(tab:Tab)=>void; cartCount:number }) {
  const items:[Tab,IconName,string][]=[["home","home","Home"],["explore","grid","Explore"],["favorites","heart","Saved"],["cart","bag","Bag"],["profile","user","Profile"]];
  return <nav className="bottom-nav">{items.map(([id,icon,label])=><button className={tab===id?"active":""} onClick={()=>setTab(id)} key={id}><span><Icon name={icon} size={21} filled={tab===id&&id==="heart"}/>{id==="cart"&&cartCount>0&&<i>{cartCount}</i>}</span><small>{label}</small></button>)}</nav>;
}

export default function App() {
  const [tab,setTab]=useState<Tab>("home");
  const [favorites,setFavorites]=useState<number[]>([1,3]);
  const [cart,setCart]=useState<number[]>([1]);
  const [product,setProduct]=useState<number|null>(null);
  const [checkout,setCheckout]=useState(false);
  const [dark,setDark]=useState(false);
  const toggleFavorite=(id:number)=>setFavorites(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);
  const addToCart=(id:number)=>{setCart(v=>v.includes(id)?v:[...v,id]);setProduct(null);setTab("cart");};
  const screen=useMemo(()=>{
    if(product) return <ProductDetail productId={product} favorite={favorites.includes(product)} onFavorite={()=>toggleFavorite(product)} onBack={()=>setProduct(null)} addToCart={addToCart} openRelated={setProduct}/>;
    if(tab==="home") return <Home favorites={favorites} toggleFavorite={toggleFavorite} openProduct={setProduct} setTab={setTab}/>;
    if(tab==="explore") return <Explore openProduct={setProduct}/>;
    if(tab==="favorites") return <Favorites favorites={favorites} toggleFavorite={toggleFavorite} openProduct={setProduct} setTab={setTab}/>;
    if(tab==="cart") return <Cart cart={cart} setCart={setCart} checkout={checkout} setCheckout={setCheckout}/>;
    return <Profile dark={dark} setDark={setDark}/>;
  },[tab,favorites,cart,product,checkout,dark]);
  return <main className={dark?"app dark":"app"}>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <div className="phone-shell">{screen}{!product&&!checkout&&<Nav tab={tab} setTab={setTab} cartCount={cart.length}/>}</div>
  </main>;
}
