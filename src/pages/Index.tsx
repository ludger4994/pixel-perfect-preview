import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ReferenceNavigation from '@/components/ReferenceNavigation';
import ReferenceFooter from '@/components/ReferenceFooter';
import SEOHead from '@/components/SEOHead';
import heroPhoto1 from '@/assets/reference/hero/event-1.webp.asset.json';
import heroPhoto2 from '@/assets/reference/hero/event-2.webp.asset.json';
import heroPhoto3 from '@/assets/reference/hero/event-3.webp.asset.json';
import heroPhoto4 from '@/assets/reference/hero/event-4.webp.asset.json';
import heroPhoto5 from '@/assets/reference/hero/event-5.webp.asset.json';
import heroPhoto6 from '@/assets/reference/hero/event-6.webp.asset.json';
import heroPhoto7 from '@/assets/reference/hero/event-7.webp.asset.json';
import heroPhoto8 from '@/assets/reference/hero/event-8.webp.asset.json';
import heroPhoto9 from '@/assets/reference/hero/event-9.webp.asset.json';
import './reference-site.css';


const heroPhotos = [heroPhoto1, heroPhoto2, heroPhoto3, heroPhoto4, heroPhoto5, heroPhoto6, heroPhoto7, heroPhoto8, heroPhoto9];
// Portrait photos whose faces sit high in the frame: anchor the crop so heads stay visible.
const heroPhotoPositions: Record<string, string> = { [heroPhoto7.asset_id]: 'center top', [heroPhoto8.asset_id]: '42% 12%', [heroPhoto9.asset_id]: 'center top' };

export default function Index() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (heroPaused) return;
    const timer = window.setInterval(() => setHeroSlide(i => (i + 1) % heroPhotos.length), 4500);
    return () => window.clearInterval(timer);
  }, [heroPaused]);
  return <div className="reference-site reference-home"><SEOHead title="Photo Booth Legends | The Photobooth Experience You Need" description="Step in a guest. Walk out a legend. Explore South Florida photo booths, keychain keepsakes, special effects and guest books for your celebration." canonical="https://photoboothlegend.com/" /><ReferenceNavigation />
    <main><section className="reference-home-hero" aria-label="Featured celebrations"><div className="reference-hero-backgrounds" aria-hidden="true">{heroPhotos.map((photo, i) => <img key={photo.asset_id} className={`reference-hero-photo${i === heroSlide ? ' is-active' : ''}`} src={photo.url} style={heroPhotoPositions[photo.asset_id] ? { objectPosition: heroPhotoPositions[photo.asset_id] } : undefined} alt="" fetchPriority={i === 0 ? 'high' : 'low'} data-active={i === heroSlide} />)}</div><div className="reference-hero-veil" /><div className="reference-home-lockup"><h1><span>The Photobooth</span><strong>Experience</strong><em>you need.</em></h1><span className="reference-fine-rule" /><p>Step in a guest. Walk out a legend.</p><small>Weddings · Quinceañeras · Corporate · Celebrations</small><div className="reference-hero-actions"><Button asChild className="reference-light"><Link to="/packages">View Packages</Link></Button><Button asChild className="reference-gold"><Link to="/booking">Book Now<ArrowRight size={18} /></Link></Button></div></div><a className="reference-scroll" href="#your-cue">Scroll<span /></a><Button type="button" variant="ghost" size="icon" className="reference-hero-pause" aria-label={heroPaused ? 'Play background slideshow' : 'Pause background slideshow'} onClick={() => setHeroPaused(value => !value)}>{heroPaused ? <Play size={16} /> : <Pause size={16} />}</Button></section>
      <section className="reference-home-cta" id="your-cue"><span className="reference-countdown" aria-hidden="true">3 · 2 · 1</span><div><span className="reference-caps">Your cue</span><h2>Ready when <em>the flash is.</em></h2><p>Choose your experience, or save your date before someone else does.</p><div className="reference-home-cta-buttons"><Button asChild className="reference-light"><Link to="/packages">View Packages</Link></Button><Button asChild className="reference-gold"><Link to="/booking">Book Now<ArrowRight size={20} /></Link></Button></div></div></section>
    </main><ReferenceFooter />
  </div>;
}
