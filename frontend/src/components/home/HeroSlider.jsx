import { useState, useEffect } from 'react';
import './HeroSlider.css';

const BANNERS = [
  { title: 'Fashion Sale', subtitle: 'Up to 70% off on top brands', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80', link: '/category/Fashion' },
  { title: 'Electronics Festival', subtitle: 'Gadgets at unbeatable prices', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&q=80', link: '/category/Electronics' },
  { title: 'Mega MadCart Sale', subtitle: 'Shop Smart. Shop MadCart.', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80', link: '/' },
  { title: 'Grocery Discounts', subtitle: 'Fresh deals every day', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=80', link: '/category/Groceries' },
  { title: 'Student Discount Week', subtitle: 'Extra 20% for students', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80', link: '/search?student=true' },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % BANNERS.length), 5000);
    return () => clearInterval(t);
  }, []);

  const banner = BANNERS[index];

  return (
    <section className="hero-slider">
      <a href={banner.link} className="hero-slide" style={{ backgroundImage: `url(${banner.image})` }}>
        <div className="hero-overlay">
          <div className="container hero-content">
            <h1>{banner.title}</h1>
            <p>{banner.subtitle}</p>
            <span className="btn">Shop Now</span>
          </div>
        </div>
      </a>
      <div className="hero-dots">
        {BANNERS.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? 'active' : ''}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
