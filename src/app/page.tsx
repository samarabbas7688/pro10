'use client'
import { useEffect, useState } from 'react'

// ---------- TYPES ----------
type Product = { id: number; name: string; price: number; image: string; stock: number; premium: boolean; }
type CartItem = Product & { quantity: number }

export default function HerbalForcePro() {
  const [page, setPage] = useState<'home' | 'products' | 'cart' | 'login' | 'dashboard'>('home')
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [password, setPassword] = useState('')
  const [isChanging, setIsChanging] = useState(false)

  // Form States
  const [name, setName] = useState(''); 
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(''); 
  const [stock, setStock] = useState('');

  // ---------- DATA SYNC ----------
  useEffect(() => {
    const saved = localStorage.getItem('h_force_prod');
    const savedCart = localStorage.getItem('h_force_cart');
    if (saved) setProducts(JSON.parse(saved));
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  const navigate = (to: typeof page) => {
    setIsChanging(true);
    setTimeout(() => { setPage(to); setIsChanging(false); }, 400);
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  // --- Core Admin Logic ---
  const saveProducts = (p: Product[]) => { 
    setProducts(p); 
    localStorage.setItem('h_force_prod', JSON.stringify(p)); 
  }

  const saveCart = (c: CartItem[]) => { 
    setCart(c); 
    localStorage.setItem('h_force_cart', JSON.stringify(c)); 
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-500 overflow-x-hidden font-sans">
      
      {/* --- ADVANCED RGB ANIMATIONS --- */}
      <style jsx global>{`
        @keyframes rgb-slide { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes pulse-glow { 0%, 100% { box-shadow: 0 0 10px rgba(168, 85, 247, 0.4); } 50% { box-shadow: 0 0 25px rgba(168, 85, 247, 0.8); } }
        
        .rgb-border {
          position: relative;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid transparent;
        }
        .rgb-border::before {
          content: ""; position: absolute; inset: -1px; border-radius: inherit; padding: 1px;
          background: linear-gradient(90deg, #ff0000, #ff00ff, #00ffff, #ff0000);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor; mask-composite: exclude;
          background-size: 200% auto; animation: rgb-slide 3s linear infinite;
        }
        .cyber-text {
          background: linear-gradient(90deg, #fff, #a855f7, #06b6d4, #fff);
          background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          animation: rgb-slide 5s linear infinite;
        }
        .page-node { animation: slideUp 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); filter: blur(10px); } to { opacity: 1; transform: translateY(0); filter: blur(0); } }
      `}</style>

      {/* --- SIDEBAR NAV --- */}
      <aside className="fixed left-0 top-0 h-full w-20 flex flex-col items-center py-10 border-r border-white/5 bg-black/80 backdrop-blur-xl z-[100] max-md:hidden">
        <div className="w-12 h-12 rgb-border rounded-xl flex items-center justify-center mb-20 font-black text-xs">HB</div>
        <div className="flex flex-col gap-12">
          {['home', 'products', 'cart', 'login'].map((id) => (
            <button key={id} onClick={() => navigate(id as any)} className={`transition-all duration-300 hover:scale-125 ${page === id ? 'opacity-100 text-purple-500 scale-125' : 'opacity-30'}`}>
              {id === 'home' && '🏠'} {id === 'products' && '🌿'} {id === 'cart' && '🛒'} {id === 'login' && '🔐'}
            </button>
          ))}
        </div>
      </aside>

      {/* --- MAIN STAGE --- */}
      <main className={`transition-all duration-500 md:ml-20 ${isChanging ? 'opacity-0 scale-95' : 'opacity-100'}`}>
        <div className="max-w-7xl mx-auto p-6 md:p-12">

          {/* PAGE: HOME */}
          {page === 'home' && (
            <section className="page-node min-h-[80vh] flex flex-col justify-center items-start">
              <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-[10px] tracking-[0.4em] uppercase font-bold mb-4">Core Interface v8.9</span>
              <h1 className="text-7xl md:text-[140px] font-black leading-[0.85] tracking-tighter mb-8 italic">
                BIO <br/> <span className="cyber-text">EVOLUTION.</span>
              </h1>
              <p className="max-w-lg text-zinc-500 text-lg mb-10 font-light">Organic synthesis meets digital precision. Welcome to the future of herbal wellness.</p>
              <button onClick={() => navigate('products')} className="rgb-border px-12 py-5 rounded-none font-black uppercase tracking-widest text-sm hover:scale-105 transition-all active:scale-95">Enter Warehouse</button>
            </section>
          )}

          {/* PAGE: PRODUCTS */}
          {page === 'products' && (
            <section className="page-node">
              <h2 className="text-5xl font-black mb-16 italic uppercase cyber-text inline-block">Catalog</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {products.length === 0 && <p className="text-zinc-600 italic uppercase tracking-widest">No data Visualized. Add items in Admin.</p>}
                {products.map(p => (
                  <div key={p.id} className="rgb-border p-5 rounded-3xl group transition-all duration-500">
                    <div className="h-72 overflow-hidden rounded-2xl bg-zinc-900 mb-6">
                      <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                    </div>
                    <div className="flex justify-between items-end mb-6">
                      <div>
                        <h3 className="text-2xl font-black uppercase italic tracking-tighter">{p.name}</h3>
                        <p className="text-purple-500 font-mono text-xl">Rs {p.price}</p>
                      </div>
                      <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">In Stock: {p.stock}</span>
                    </div>
                    <button onClick={() => {
                        const updated = [...cart, {...p, quantity: 1}];
                        saveCart(updated);
                        alert("Synchronized to Cart");
                    }} className="w-full py-4 bg-white text-black font-black uppercase text-xs tracking-[0.2em] hover:bg-purple-500 hover:text-white transition-all">Add to Cart</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PAGE: CART */}
          {page === 'cart' && (
            <section className="page-node max-w-4xl mx-auto">
              <h2 className="text-4xl font-black mb-10 uppercase italic cyber-text inline-block">Your Extraction</h2>
              {cart.length === 0 ? (
                <div className="rgb-border p-20 text-center rounded-3xl">
                  <p className="text-zinc-500 uppercase tracking-widest text-xs">Database Empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, i) => (
                    <div key={i} className="rgb-border p-6 rounded-2xl flex items-center gap-6">
                      <img src={item.image} className="w-20 h-20 object-cover rounded-lg" />
                      <div className="flex-1">
                        <h4 className="font-black uppercase text-lg italic">{item.name}</h4>
                        <p className="text-purple-400 font-mono">Rs {item.price}</p>
                      </div>
                      <button onClick={() => saveCart(cart.filter((_, idx) => idx !== i))} className="px-4 py-2 border border-red-500/20 text-red-500 text-[10px] font-black uppercase hover:bg-red-500 hover:text-white transition">Delete</button>
                    </div>
                  ))}
                  <div className="mt-12 p-10 bg-white/5 flex justify-between items-center rounded-3xl">
                    <span className="text-xs uppercase font-bold text-zinc-500 tracking-[0.3em]">Total Credits</span>
                    <span className="text-4xl font-black font-mono">Rs {cart.reduce((a, b) => a + b.price, 0)}</span>
                  </div>
                  <button className="w-full py-6 rgb-border font-black uppercase tracking-[0.5em] mt-6 text-lg">Initialize Payment</button>
                </div>
              )}
            </section>
          )}

          {/* PAGE: LOGIN (PASSWORD: 8977) */}
          {page === 'login' && (
            <section className="page-node max-w-md mx-auto py-20">
              <div className="rgb-border p-12 rounded-[40px] text-center">
                <h2 className="text-3xl font-black italic mb-8 uppercase cyber-text">Auth</h2>
                <input 
                  type="password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  className="w-full bg-transparent border-b border-white/20 p-4 text-center text-2xl tracking-[0.5em] outline-none focus:border-purple-500 transition-all mb-8"
                  placeholder="••••"
                />
                <button onClick={() => {
                  if(password === '8977') navigate('dashboard');
                  else alert("Access Denied");
                  setPassword('');
                }} className="w-full py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-purple-500 hover:text-white transition-all">Unlock System</button>
              </div>
            </section>
          )}

          {/* PAGE: DASHBOARD (ADMIN TERMINAL) */}
          {page === 'dashboard' && (
            <section className="page-node">
              <div className="flex justify-between items-center mb-12 border-b border-white/10 pb-6">
                <h2 className="text-3xl font-black uppercase italic cyber-text">Terminal</h2>
                <button onClick={() => navigate('home')} className="text-[10px] font-bold tracking-widest opacity-40 hover:opacity-100 transition">SHUTDOWN</button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Form to Add Product */}
                <div className="rgb-border p-8 rounded-3xl">
                  <h3 className="text-[10px] font-bold tracking-widest text-purple-500 uppercase mb-8">Data Injection</h3>
                  <div className="space-y-4">
                    <input placeholder="Item Name" value={name} onChange={e => setName(e.target.value)} className="w-full bg-black/50 border border-white/10 p-4 text-xs outline-none focus:border-purple-500" />
                    <input placeholder="Credits (Price)" type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full bg-black/50 border border-white/10 p-4 text-xs outline-none focus:border-purple-500" />
                    <input placeholder="Stock Units" type="number" value={stock} onChange={e => setStock(e.target.value)} className="w-full bg-black/50 border border-white/10 p-4 text-xs outline-none focus:border-purple-500" />
                    
                    {/* Image Upload Box */}
                    <div className="relative h-24 border border-dashed border-white/20 flex items-center justify-center hover:bg-white/5 transition cursor-pointer">
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                      <span className="text-[10px] uppercase text-zinc-500">{image ? "Image Ready ✅" : "Upload Data Visual"}</span>
                    </div>

                    <button onClick={() => {
                      if(!name || !price || !image) return alert("Error: Missing Data Parameters");
                      const newP: Product = { 
                        id: Date.now(), 
                        name, 
                        price: Number(price), 
                        image, 
                        stock: Number(stock) || 0, 
                        premium: true 
                      };
                      saveProducts([...products, newP]);
                      // Clear Form
                      setName(''); setPrice(''); setImage(''); setStock('');
                      alert("Product Synced to Database");
                    }} className="w-full py-4 bg-purple-600 text-white font-black uppercase text-[10px] tracking-widest hover:bg-white hover:text-black transition-all">Confirm Database Entry</button>
                  </div>
                </div>

                {/* Inventory View */}
                <div className="lg:col-span-2 space-y-3">
                  <h3 className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Active Inventory</h3>
                  <div className="grid gap-3 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                    {products.length === 0 && <p className="text-zinc-700 italic">No products detected in local server.</p>}
                    {products.map(p => (
                      <div key={p.id} className="rgb-border p-4 rounded-xl flex items-center gap-6 bg-black/40">
                        <img src={p.image} className="w-12 h-12 object-cover rounded-md" />
                        <div className="flex-1">
                          <p className="font-black uppercase text-xs italic tracking-wider">{p.name}</p>
                          <p className="text-[9px] font-mono text-purple-400">PRICE: Rs {p.price} | STOCK: {p.stock}</p>
                        </div>
                        <button 
                          onClick={() => saveProducts(products.filter(x => x.id !== p.id))} 
                          className="text-[9px] font-black text-red-500 border border-red-500/20 px-4 py-2 hover:bg-red-500 hover:text-white transition"
                        >
                          ERASE
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

        </div>
      </main>

      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full"></div>
      </div>
    </div>
  )
}