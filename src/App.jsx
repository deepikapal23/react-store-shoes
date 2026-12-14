import { useState } from 'react';
import { ShoppingBag, Plus, Minus, Trash2, Footprints, ArrowRight } from 'lucide-react';

const shoes = [
  {
    id: 1, name: 'Cloud Runner', category: 'RUNNING • MEN', price: 2499, tag: 'BESTSELLER',
    color: 'Sand / White',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 2, name: 'Street Classic', category: 'CASUAL • UNISEX', price: 1899, tag: 'NEW',
    color: 'White / Red',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 3, name: 'Urban Flex', category: 'LIFESTYLE • MEN', price: 2199,
    color: 'Black / Grey',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 4, name: 'Daily Move', category: 'SPORTS • WOMEN', price: 2799,
    color: 'Pink / Cream',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 5, name: 'Retro Court', category: 'CASUAL • UNISEX', price: 1999,
    color: 'Blue / White',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 6, name: 'Trail Pro', category: 'OUTDOOR • MEN', price: 3299,
    color: 'Olive / Black',
    image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85'
  }
];

const money = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
}).format(amount);

function ShoeCard({ shoe, onAdd }) {
  return (
    <article className="shoe-card">
      <div className="shoe-image-wrap">
        {shoe.tag && <span className="tag">{shoe.tag}</span>}
        <img src={shoe.image} alt={shoe.name} onError={(e) => {
          e.currentTarget.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85';
        }} />
      </div>
      <div className="shoe-info">
        <div>
          <p className="category">{shoe.category}</p>
          <h3>{shoe.name}</h3>
          <p className="color-name">{shoe.color}</p>
        </div>
        <div className="shoe-bottom">
          <strong>{money(shoe.price)}</strong>
          <button className="add-button" onClick={() => onAdd(shoe)}>
            Add to cart <Plus size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

function CartItem({ item, onDecrease, onIncrease, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p>{money(item.price)} each</p>
        <div className="quantity-control">
          <button aria-label={`Decrease ${item.name} quantity`} onClick={() => onDecrease(item.id)}><Minus size={14} /></button>
          <span>{item.quantity}</span>
          <button aria-label={`Increase ${item.name} quantity`} onClick={() => onIncrease(item)}><Plus size={14} /></button>
        </div>
      </div>
      <div className="cart-item-end">
        <strong>{money(item.price * item.quantity)}</strong>
        <button className="remove-button" aria-label={`Remove ${item.name}`} onClick={() => onRemove(item.id)}><Trash2 size={15} /></button>
      </div>
    </div>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (shoe) => {
    setCart(currentCart => {
      const existing = currentCart.find(item => item.id === shoe.id);
      if (existing) {
        return currentCart.map(item =>
          item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...currentCart, { ...shoe, quantity: 1 }];
    });
  };

  const increaseQuantity = (shoe) => addToCart(shoe);

  const decreaseQuantity = (id) => {
    setCart(currentCart => currentCart
      .map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart(currentCart => currentCart.filter(item => item.id !== id));
  };

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-icon"><Footprints size={21} /></span> stride<span className="brand-dot">.</span></a>
        <nav><a href="#collection">Collection</a><a href="#cart">Your cart</a></nav>
        <a className="bag-link" href="#cart"><ShoppingBag size={18} /><span>{itemCount}</span></a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">FIND YOUR NEXT FAVOURITE</p>
            <h1>Every step<br /><em>starts here.</em></h1>
            <p className="hero-description">Comfort that keeps up. Style that stands out. Find the pair that feels like you.</p>
            <a className="shop-link" href="#collection">Explore collection <ArrowRight size={17} /></a>
          </div>
          <div className="hero-art">
            <div className="hero-circle"></div>
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=90" alt="Featured red sneaker" />
            <span className="hero-note">MADE TO<br />MOVE.</span>
          </div>
          <div className="hero-index">01 / 06</div>
        </section>

        <div className="store-layout">
          <section className="collection" id="collection">
            <div className="section-heading">
              <div><p className="eyebrow">THE STRIDE EDIT</p><h2>Shop the collection</h2></div>
              <span className="product-count">06 PRODUCTS</span>
            </div>
            <div className="shoe-grid">
              {shoes.map(shoe => <ShoeCard key={shoe.id} shoe={shoe} onAdd={addToCart} />)}
            </div>
          </section>

          <aside className="cart-panel" id="cart">
            <div className="cart-heading">
              <div><p className="eyebrow">YOUR SELECTION</p><h2>Shopping cart <span>({itemCount})</span></h2></div>
              <ShoppingBag size={22} />
            </div>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-icon"><ShoppingBag size={27} /></div>
                <h3>Your cart is waiting</h3>
                <p>Looks like you haven't added any shoes yet. Find your perfect pair!</p>
                <a href="#collection">Browse shoes <ArrowRight size={15} /></a>
              </div>
            ) : (
              <div className="cart-items">
                {cart.map(item => (
                  <CartItem key={item.id} item={item} onDecrease={decreaseQuantity}
                    onIncrease={increaseQuantity} onRemove={removeFromCart} />
                ))}
              </div>
            )}
            <div className="cart-summary">
              <div className="summary-line"><span>Subtotal</span><strong>{money(cartTotal)}</strong></div>
              <div className="summary-line delivery"><span>Delivery</span><strong>{cart.length ? 'FREE' : '—'}</strong></div>
              <div className="summary-total"><span>Total</span><strong>{money(cartTotal)}</strong></div>
              <button className="checkout-button" disabled={cart.length === 0} onClick={() => alert('This is a demo store. Checkout is not connected.')}>
                Proceed to checkout <ArrowRight size={17} />
              </button>
              <p className="secure-note">A little comfort, just a few clicks away.</p>
            </div>
          </aside>
        </div>
      </main>
      <footer><span>stride<span className="brand-dot">.</span></span><p>STEP INTO YOUR OWN STYLE.</p><span>© 2026 STRIDE STORE</span></footer>
    </div>
  );
}
