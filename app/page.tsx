'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const categories = ['ALL', 'PORTRAIT', 'SCENE', 'LIFE', 'PRIVATE WORK'] as const;
type Category = (typeof categories)[number];

const photographs = [
  { src: '/images/01.jpg', category: 'SCENE' },
  { src: '/images/02.jpg', category: 'LIFE' },
  { src: '/images/03.jpg', category: 'PRIVATE WORK' },
  { src: '/images/04.jpg', category: 'SCENE' },
  { src: '/images/05.jpg', category: 'PORTRAIT' },
  { src: '/images/06.jpg', category: 'LIFE' },
  { src: '/images/07.jpg', category: 'PRIVATE WORK' },
  { src: '/images/08.jpg', category: 'PORTRAIT' },
  { src: '/images/09.jpg', category: 'PRIVATE WORK' },
] as const;

export default function Home() {
  const [active, setActive] = useState<Category>('ALL');
  const [selected, setSelected] = useState<(typeof photographs)[number] | null>(null);
  const [about, setAbout] = useState(false);
  const visible = active === 'ALL' ? photographs : photographs.filter((photo) => photo.category === active);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && (setSelected(null), setAbout(false));
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="portfolio-shell">
      <aside className="sidebar">
        <div className="brand">
          <a href="#top" onClick={() => { setActive('ALL'); setAbout(false); }}>
            <span className="brand-cn">张柳</span>
            <span>ZHANG LIU</span>
            <span>PHOTOGRAPHER</span>
          </a>
        </div>

        <nav aria-label="作品分类">
          {categories.map((category) => (
            <button key={category} className={!about && active === category ? 'active' : ''} onClick={() => { setActive(category); setAbout(false); }}>
              {category}
            </button>
          ))}
        </nav>

        <div className="side-footer">
          <button className={about ? 'active' : ''} onClick={() => setAbout(true)}>PROFILE</button>
          <a href="mailto:hello@example.com">CONTACT</a>
          <span>© ZHANG LIU</span>
        </div>
      </aside>

      <section id="top" className="content">
        <header className="mobile-header">
          <button onClick={() => { setActive('ALL'); setAbout(false); }}>张柳 / ZHANG LIU</button>
          <button onClick={() => setAbout(!about)}>{about ? 'WORKS' : 'PROFILE'}</button>
        </header>

        {about ? (
          <article className="profile">
            <p className="profile-label">PROFILE</p>
            <h1>张柳<br /><span>ZHANG LIU</span></h1>
            <div className="profile-copy">
              <p>关注人、地方，以及日常生活中差一点被忽略的瞬间。</p>
              <p>Based in China.<br />Available for portrait, editorial and personal projects.</p>
            </div>
          </article>
        ) : (
          <div className="image-grid" aria-live="polite">
            {visible.map((photo, index) => (
              <button className="thumb" key={photo.src} onClick={() => setSelected(photo)} aria-label={`查看作品 ${index + 1}`}>
                <Image src={photo.src} alt="" fill sizes="(max-width: 700px) 50vw, 32vw" priority={index < 9} />
              </button>
            ))}
          </div>
        )}

        <div className="mobile-categories">
          {categories.map((category) => <button key={category} className={!about && active === category ? 'active' : ''} onClick={() => { setActive(category); setAbout(false); }}>{category}</button>)}
        </div>
      </section>

      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="照片大图" onClick={() => setSelected(null)}>
          <button className="close" onClick={() => setSelected(null)}>CLOSE ×</button>
          <div className="lightbox-image" onClick={(event) => event.stopPropagation()}>
            <Image src={selected.src} alt="" fill sizes="95vw" priority />
          </div>
        </div>
      )}
    </main>
  );
}
