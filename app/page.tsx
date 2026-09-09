'use client';

import Image from 'next/image';
import { useState } from 'react';

const categories = ['All', 'People', 'Places', 'Moments', 'Personal'] as const;
type Category = (typeof categories)[number];
const photographs: Array<{ src: string; title: string; category: Exclude<Category, 'All'>; year: string }> = [
  { src: '/images/01.jpg', title: 'Early Light', category: 'Moments', year: '2025' },
  { src: '/images/02.jpg', title: 'After Dark', category: 'Places', year: '2026' },
  { src: '/images/03.jpg', title: 'A Quiet Distance', category: 'Personal', year: '2025' },
  { src: '/images/04.jpg', title: 'Blue Hour', category: 'Moments', year: '2026' },
  { src: '/images/05.jpg', title: 'Passing By', category: 'People', year: '2026' },
  { src: '/images/06.jpg', title: 'November, 07:16', category: 'Places', year: '2024' },
  { src: '/images/07.jpg', title: 'One Minute Later', category: 'Personal', year: '2024' },
  { src: '/images/08.jpg', title: 'On the Way', category: 'People', year: '2025' },
  { src: '/images/09.jpg', title: 'Still Here', category: 'Personal', year: '2026' },
];

export default function Home() {
  const [active, setActive] = useState<Category>('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const visible = active === 'All' ? photographs : photographs.filter((photo) => photo.category === active);

  return (
    <main>
      <header className="site-header">
        <a className="identity" href="#top" aria-label="张柳摄影作品集首页">
          <span className="identity-cn">张柳</span><span className="identity-en">ZHANG LIU / PHOTOGRAPHY</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen ? 'Close' : 'Menu'}</button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="摄影作品分类">
          {categories.map((category) => (
            <button key={category} className={active === category ? 'active' : ''} onClick={() => { setActive(category); setMenuOpen(false); }}>{category}</button>
          ))}
          <a href="#about">About</a>
        </nav>
      </header>

      <section id="top" className="intro" aria-labelledby="intro-title">
        <p className="eyebrow">SELECTED WORKS / 2024—2026</p>
        <h1 id="intro-title">在日常经过之前，<br />先把它看清楚。</h1>
        <p className="intro-en">Photographs of people, places,<br />and the quiet space in between.</p>
        <span className="scroll-mark" aria-hidden="true">↓</span>
      </section>

      <section className="gallery" aria-live="polite">
        {visible.map((photo, index) => (
          <figure className={`photo photo-${index % 5}`} key={photo.src}>
            <div className="image-wrap"><Image src={photo.src} alt={photo.title} fill sizes="(max-width: 700px) 100vw, 72vw" priority={index < 2} /></div>
            <figcaption><span>{String(index + 1).padStart(2, '0')} / {photo.title}</span><span>{photo.category} · {photo.year}</span></figcaption>
          </figure>
        ))}
      </section>

      <section id="about" className="about">
        <p className="eyebrow">ABOUT</p>
        <div className="about-grid">
          <h2>我拍摄那些<br />差一点被忽略的瞬间。</h2>
          <div className="about-copy">
            <p>张柳，摄影创作者。关注人、地方与日常生活中的细小情绪。这里先放下一个开始，之后再慢慢长成完整的系列。</p>
            <a href="mailto:hello@example.com">Contact / 联系我 ↗</a>
          </div>
        </div>
      </section>
      <footer><span>© 2026 ZHANG LIU</span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
