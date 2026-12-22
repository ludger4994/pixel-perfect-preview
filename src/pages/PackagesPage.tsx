import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import BookingNavigation from '@/components/BookingNavigation';
import SEOHead from '@/components/SEOHead';
import { experiences, bookingBackdrops, premiumBackdrops, compatibleAddons, type Experience } from '@/lib/booking-experiences';
import { bookingSelectionUrl, personalizationChips } from '@/lib/package-selection';
import './booking-form.css';
import './packages.css';

const groups = [
  { number: '01', title: 'Photo Experiences', subtitle: 'The heart of the party. Every guest leaves with a memory.', ids: ['photo-keychain', 'selfie', 'lux', '360', 'retro'] },
  { number: '02', title: 'Special Effects', subtitle: 'Moments that make the whole room stop and watch.', ids: ['sparks', 'clouds'] },
  { number: '03', title: 'Audio & Video Guest Books', subtitle: 'Voices and wishes you can replay for years.', ids: ['telephone', 'video-guestbook'] },
];

// Where each photo sits inside its 16:9 frame so the main subject stays visible. Photos are only cropped, never stretched.
const photoPositions: Record<string, string> = {
  'Lux Booth (DSLR Booth)': '30% center',
  'Photobooth Keychain Station': 'center 48%',
  'Telephone Audio Guest Book': 'center 22%',
  'Video Guest Book': 'center 40%',
  'Jewel Tone Flower Wall': 'center 18%',
  'Pink Rose Flower Wall': 'center 18%',
  'Lush Greenery Wall': 'center 22%',
  'Gold Shimmer Wall': 'center 40%',
};

// Tall photos shown whole inside the landscape frame, over a soft blurred copy of the same photo.
const fullPhotos = new Set(['Retro Photobooth — Standalone', 'Telephone Audio Guest Book', 'Video Guest Book']);

type Detail = { kind: 'service'; experience: Experience } | { kind: 'backdrop'; name: string; image: string; label: string };

function Tile({ name, image, selected, badge, eager, signature, description, onOpen }: { name: string; image?: string; selected?: boolean; badge?: string; eager?: boolean; signature?: boolean; description?: string; onOpen: () => void }) {
  if (signature) return <article className={`package-tile package-signature${selected ? ' is-selected' : ''}`}>
    <button type="button" className="package-tile-open package-signature-open" aria-label={`View ${name} details${selected ? ' (selected)' : ''}`} onClick={onOpen}>
      <span className="package-tile-photo">{image && <img src={image} alt={name} loading="eager" />}{selected && <span className="package-tile-check"><Check size={18} /></span>}</span>
      <span className="package-signature-info"><span className="package-signature-label">Our Signature Experience</span><span className="package-tile-name">{name}</span><span className="package-signature-description">{description}</span><span className="package-signature-features">Custom photo keychains · Pearl & leather straps · Personalized charms</span><span className="package-signature-cta">Explore the experience <ArrowRight size={18} /></span></span>
    </button>
  </article>;
  return <article className={`package-tile${selected ? ' is-selected' : ''}${signature ? ' package-signature' : ''}${name === 'Lux Booth (DSLR Booth)' ? ' package-lux' : ''}`}>
    <button type="button" className="package-tile-open" aria-label={`View ${name} details${selected ? ' (selected)' : ''}`} onClick={onOpen}>
      <span className="package-tile-photo">{image && fullPhotos.has(name) && <img className="package-tile-blur" src={image} alt="" aria-hidden="true" loading={eager ? 'eager' : 'lazy'} />}{image && <img className={fullPhotos.has(name) ? 'package-tile-full' : undefined} src={image} alt={name} loading={eager ? 'eager' : 'lazy'} style={{ objectPosition: photoPositions[name] || 'center' }} />}{badge && <span className="package-tile-badge">{badge}</span>}{selected && <span className="package-tile-check"><Check size={14} /></span>}</span>
      <span className="package-tile-name">{name}</span>
    </button>
  </article>;
}

function CategoryHeading({ number, title, subtitle }: { number: string; title: string; subtitle: string }) {
  return <div className="package-category-heading"><span className="booking-small-number">{number}</span><h2>{title}</h2><p>{subtitle}</p></div>;
}

export default function PackagesPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [detail, setDetail] = useState<Detail | null>(null);
  const selectedNames = experiences.filter(item => selected.includes(item.id)).map(item => item.name);
  const toggle = (id: string) => setSelected(prev => prev.includes(id) ? prev.filter(value => value !== id) : [...prev, id]);
  const service = detail?.kind === 'service' ? detail.experience : null;
  const serviceSelected = service ? selected.includes(service.id) : false;
  return <div className="pbl-booking pbl-packages">
    <SEOHead title="Photo Booth Experiences & Packages | Photo Booth Legends" description="Choose South Florida photo booths, keychain keepsakes, special effects, audio and video guest books, and beautiful backdrops for your custom event quote." canonical="https://photoboothlegend.com/packages" />
    <BookingNavigation />
    <section className="booking-intro package-intro"><span className="booking-eyebrow">PHOTO BOOTH LEGENDS · SOUTH FLORIDA</span><h1>Choose Your <em>Experiences</em></h1><p>From photo booths to unforgettable special effects, pick everything you'd love at your celebration. We'll send a custom quote.</p><div className="booking-intro-note"><span />Select one or more · personalize the details · receive a custom quote<span /></div></section>
    <main className="packages-main" id="experiences">{groups.map(group => <section className="package-category" key={group.number}><CategoryHeading {...group} /><div className="package-tile-grid">{group.ids.map(id => { const experience = experiences.find(item => item.id === id); return experience ? <Tile key={id} name={experience.name} image={experience.image} description={experience.description} selected={selected.includes(id)} signature={id === 'photo-keychain'} badge={id === 'photo-keychain' ? 'Signature' : undefined} eager={group.number === '01'} onOpen={() => setDetail({ kind: 'service', experience })} /> : null; })}</div></section>)}
      <section className="package-category package-backdrop-collection"><CategoryHeading number="04" title="Backdrop Collection" subtitle="Pair your photo experience with a beautiful backdrop, or let us choose one for you." /><h3 className="package-backdrop-group">Standard Backdrops</h3><div className="package-tile-grid">{bookingBackdrops.map(backdrop => <Tile key={backdrop.name} name={backdrop.name} image={backdrop.image} onOpen={() => setDetail({ kind: 'backdrop', name: backdrop.name, image: backdrop.image, label: 'Standard Backdrop' })} />)}</div><div className="package-premium-heading"><h3 className="package-backdrop-group">Flower & Shimmer Walls</h3><span>Premium Backdrops</span></div><div className="package-tile-grid">{premiumBackdrops.map(backdrop => <Tile key={backdrop.name} name={backdrop.name} image={backdrop.image} badge="Premium" onOpen={() => setDetail({ kind: 'backdrop', name: backdrop.name, image: backdrop.image, label: `Premium Backdrop · ${backdrop.group}` })} />)}</div></section>
      <div className="booking-assistance"><span>Something special in mind?</span><a href="tel:9545485809">Let's talk <ArrowRight size={14} /> 954-548-5809</a></div>
    </main>
    <aside className="package-selection-bar" aria-label="Selected experiences"><div className="package-selection-inner"><div className="package-selection-summary" aria-live="polite"><span className="package-selection-count">{selected.length}</span><div><strong>{selected.length === 0 ? 'No experiences selected yet' : `${selected.length} ${selected.length === 1 ? 'experience' : 'experiences'} selected`}</strong><p>{selectedNames.length ? selectedNames.join(' · ') : 'Your celebration starts here.'}</p></div></div><Button asChild className="booking-primary package-continue"><Link to={bookingSelectionUrl(selected)}>Continue to Booking <ArrowRight size={16} /></Link></Button></div></aside>
    <Dialog open={detail !== null} onOpenChange={open => { if (!open) setDetail(null); }}>
      {detail && <DialogContent className="package-modal">
        <div className={`package-modal-photo${service?.id === 'lux' ? ' package-modal-lux' : ''}`}><img src={service ? service.image : detail.kind === 'backdrop' ? detail.image : undefined} alt={service ? service.name : detail.kind === 'backdrop' ? detail.name : ''} /></div>
        {service ? <div className="package-modal-body">
          <DialogTitle className="package-modal-title">{service.name}</DialogTitle>
          <DialogDescription className="package-modal-description">{service.description}</DialogDescription>
          <span className="package-detail-label">You'll personalize</span>
          <div className="package-chips">{personalizationChips(service).map(chip => <span key={chip}>{chip}</span>)}</div>
          <p className="package-addons"><strong>Add-ons</strong> {compatibleAddons([service.id]).map(addon => addon.name).join(' · ')}</p>
          <Button type="button" variant={serviceSelected ? 'default' : 'outline'} aria-label={`${serviceSelected ? 'Deselect' : 'Select'} ${service.name}`} aria-pressed={serviceSelected} className={`package-select${serviceSelected ? ' is-selected' : ''}`} onClick={() => { toggle(service.id); setDetail(null); }}>{serviceSelected ? <>Selected · Tap to Remove <Check size={16} /></> : <>Select Experience <Plus size={16} /></>}</Button>
        </div> : detail.kind === 'backdrop' && <div className="package-modal-body">
          <span className="package-detail-label">{detail.label}</span>
          <DialogTitle className="package-modal-title">{detail.name}</DialogTitle>
          <DialogDescription className="package-modal-description">Pair this backdrop with your photo experience. You'll choose your backdrop while personalizing your booking.</DialogDescription>
        </div>}
      </DialogContent>}
    </Dialog>
  </div>;
}
