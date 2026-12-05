import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, MapPin, Menu, Play, Quote, Star, Waves, X } from 'lucide-react';
import './styles.css';

const photos = {
  hero: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1800&q=90',
  crab: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85',
  prawn: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=85',
  fish: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=900&q=85',
  video: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85',
};

const menuItems = [
  { name: 'ปูม้าผัดพริกไทยดำ', en: 'BLACK PEPPER BLUE CRAB', price: '฿680', image: photos.crab, tag: 'ซิกเนเจอร์' },
  { name: 'กุ้งลายเสือเผา', en: 'CHARCOAL TIGER PRAWNS', price: '฿890', image: photos.prawn, tag: 'สดทุกวัน' },
  { name: 'ปลากะพงนึ่งมะนาว', en: 'STEAMED SEA BASS · LIME', price: '฿520', image: photos.fish, tag: 'แนะนำ' },
];

const defaultMedia = { hero: photos.hero, story: photos.prawn, video: photos.video, videoTitle: 'วันนี้เราเลือกซีฟูดกันยังไง?', videoUrl: '' };
const defaultStore = { name: 'ชื่อร้านของคุณ', phone: 'เบอร์โทรศัพท์ร้าน', address: 'ที่อยู่ร้านและจังหวัด', hours: 'ทุกวัน 11:00 – 22:00 น.', facebook: 'https://www.facebook.com/', tiktok: 'https://www.tiktok.com/', mapUrl: 'https://maps.google.com/' };
const featuredReviews = [
  { id: 'review-1', name: 'พิมพ์ชนก ว.', initials: 'พ', meta: 'ลูกค้า · 2 สัปดาห์ที่แล้ว', text: 'กุ้งสดมาก น้ำจิ้มซีฟูดคือดีจนต้องขอเพิ่ม บรรยากาศร้านสบาย ๆ เหมาะกับมื้อครอบครัวสุด ๆ', rating: 5, tone: 'avatar-peach' },
  { id: 'review-2', name: 'ธนกฤต ส.', initials: 'ธ', meta: 'ลูกค้า · 1 เดือนที่แล้ว', text: 'แวะมาก่อนกลับกรุงเทพ ประทับใจปลานึ่งมะนาวมาก พนักงานแนะนำเมนูดี ไว้มาอีกแน่นอนครับ', rating: 5, tone: 'avatar-blue' },
  { id: 'review-3', name: 'อรทัย พ.', initials: 'อ', meta: 'ลูกค้า · 3 สัปดาห์ที่แล้ว', text: 'อาหารทะเลสด วิวดีมาก พาครอบครัวมาทานแล้วทุกคนชอบค่ะ', rating: 5, tone: 'avatar-peach' },
  { id: 'review-4', name: 'Michael R.', initials: 'M', meta: 'ลูกค้า · 2 เดือนที่แล้ว', text: 'Great seafood, friendly staff, and a lovely atmosphere by the water.', rating: 5, tone: 'avatar-blue' },
  { id: 'review-5', name: 'สุภาวดี น.', initials: 'ส', meta: 'ลูกค้า · 1 เดือนที่แล้ว', text: 'ปูสดมาก รสชาติดีทุกจาน บริการรวดเร็ว กลับมาอีกแน่นอน', rating: 4, tone: 'avatar-peach' },
  { id: 'review-6', name: 'กิตติพงษ์ ท.', initials: 'ก', meta: 'ลูกค้า · 5 วันที่แล้ว', text: 'หอยเชลล์ย่างเนยหอมมาก จานใหญ่กว่าที่คิด พนักงานบริการดีครับ', rating: 5, tone: 'avatar-blue' },
  { id: 'review-7', name: 'นภัสสร จ.', initials: 'น', meta: 'ลูกค้า · 1 สัปดาห์ที่แล้ว', text: 'บรรยากาศดีมาก ชอบที่เลือกความเผ็ดได้ เมนูเด็กก็มีค่ะ', rating: 5, tone: 'avatar-peach' },
  { id: 'review-8', name: 'Daniel K.', initials: 'D', meta: 'ลูกค้า · 3 สัปดาห์ที่แล้ว', text: 'Fresh seafood and a beautiful sunset view. The grilled prawns were excellent.', rating: 4, tone: 'avatar-blue' },
  { id: 'review-9', name: 'วรัญญา ม.', initials: 'ว', meta: 'ลูกค้า · 1 เดือนที่แล้ว', text: 'ปลานึ่งมะนาวรสชาติจัดจ้านกำลังดี ข้าวผัดปูก็อร่อยค่ะ', rating: 5, tone: 'avatar-peach' },
  { id: 'review-10', name: 'ปกรณ์ ส.', initials: 'ป', meta: 'ลูกค้า · 2 เดือนที่แล้ว', text: 'มาเป็นกลุ่มก็สะดวก มีเมนูให้เลือกเยอะ วัตถุดิบสดดีครับ', rating: 5, tone: 'avatar-blue' },
];
const defaultVideos = menuItems.map((item, index) => ({
  id: `menu-${index + 1}`, title: item.name, en: item.en, price: item.price, tag: item.tag,
  type: 'image', src: item.image, thumb: item.image,
}));

function readSavedVideos() {
  try { return JSON.parse(localStorage.getItem('seafood-media-items') || 'null') || defaultVideos; }
  catch { return defaultVideos; }
}

function openMediaDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('seafood-demo-assets', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('files');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function storeMediaFile(id, file) {
  const db = await openMediaDb();
  await new Promise((resolve, reject) => { const tx = db.transaction('files', 'readwrite'); tx.objectStore('files').put(file, id); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); });
  db.close();
}

async function loadMediaFile(id) {
  const db = await openMediaDb();
  const value = await new Promise((resolve, reject) => { const tx = db.transaction('files', 'readonly'); const request = tx.objectStore('files').get(id); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
  db.close();
  return value;
}

async function deleteMediaFile(id) {
  const db = await openMediaDb();
  await new Promise((resolve, reject) => { const tx = db.transaction('files', 'readwrite'); tx.objectStore('files').delete(id); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); });
  db.close();
}

function readSavedMedia() {
  try { return { ...defaultMedia, ...JSON.parse(localStorage.getItem('phuket-seafood-media') || '{}') }; }
  catch { return defaultMedia; }
}

function readSavedStore() {
  try { return { ...defaultStore, ...JSON.parse(localStorage.getItem('seafood-store-info') || '{}') }; }
  catch { return defaultStore; }
}

function resizeImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const scale = Math.min(1, 1800 / image.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function App() {
  const [admin] = useState(window.location.pathname.replace(/\/$/, '') === '/admin');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [browseReviewsOpen, setBrowseReviewsOpen] = useState(false);
  const [reviewStarFilter, setReviewStarFilter] = useState(0);
  const [rating, setRating] = useState(5);
  const [reviewSent, setReviewSent] = useState(false);
  const [videos, setVideos] = useState(readSavedVideos);
  const [newVideo, setNewVideo] = useState('');
  const [newMediaType, setNewMediaType] = useState('video');
  const [newMediaFile, setNewMediaFile] = useState(null);
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newCoverFile, setNewCoverFile] = useState(null);
  const [media, setMedia] = useState(readSavedMedia);
  const [store, setStore] = useState(readSavedStore);
  const [featuredVideoSrc, setFeaturedVideoSrc] = useState('');
  const [selectedReviewIds, setSelectedReviewIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('seafood-featured-reviews') || 'null') || featuredReviews.map(review => review.id); }
    catch { return featuredReviews.map(review => review.id); }
  });
  useEffect(() => { try { localStorage.setItem('phuket-seafood-media', JSON.stringify(media)); } catch { /* Browser storage can be full. */ } }, [media]);
  useEffect(() => { try { localStorage.setItem('seafood-store-info', JSON.stringify(store)); } catch { /* Browser storage can be full. */ } }, [store]);
  useEffect(() => {
    let cancelled = false;
    let objectUrl = '';
    if (!media.videoAssetId) { setFeaturedVideoSrc(''); return undefined; }
    loadMediaFile(media.videoAssetId).then(file => {
      if (!file || cancelled) return;
      objectUrl = URL.createObjectURL(file);
      setFeaturedVideoSrc(objectUrl);
    }).catch(() => setFeaturedVideoSrc(''));
    return () => { cancelled = true; if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [media.videoAssetId]);
  useEffect(() => { try { localStorage.setItem('seafood-featured-reviews', JSON.stringify(selectedReviewIds)); } catch { /* Browser storage can be full. */ } }, [selectedReviewIds]);
  useEffect(() => {
    try { localStorage.setItem('seafood-media-items', JSON.stringify(videos.map(item => ({ ...item, src: item.assetId ? '' : item.src })))); } catch { /* Browser storage can be full. */ }
  }, [videos]);
  useEffect(() => {
    let cancelled = false;
    Promise.all(videos.filter(item => item.assetId && !item.src).map(async item => {
      try { const file = await loadMediaFile(item.assetId); return file ? [item.id, URL.createObjectURL(file)] : null; }
      catch { return null; }
    })).then(entries => {
      if (cancelled) { entries.filter(Boolean).forEach(([, url]) => URL.revokeObjectURL(url)); return; }
      const urls = new Map(entries.filter(Boolean));
      if (urls.size) setVideos(current => current.map(item => urls.has(item.id) ? { ...item, src: urls.get(item.id) } : item));
    });
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    if (admin || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('home-motion-ready');
    const targets = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    }), { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
    targets.forEach(target => observer.observe(target));
    return () => { observer.disconnect(); document.documentElement.classList.remove('home-motion-ready'); };
  }, [admin]);

  const go = (e, id) => { e.preventDefault(); setMobileMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  const addVideo = async (e) => {
    e.preventDefault();
    if (!newVideo.trim() && !newMediaFile && !newMediaUrl.trim()) return;
    const id = crypto.randomUUID();
    const title = newVideo.trim() || newMediaFile?.name || 'สื่อใหม่';
    let src = newMediaUrl.trim();
    let assetId = '';
    if (newMediaFile) {
      if (newMediaType === 'video') { assetId = `media-${id}`; await storeMediaFile(assetId, newMediaFile); src = URL.createObjectURL(newMediaFile); }
      else src = await resizeImageFile(newMediaFile);
    }
    const thumb = newCoverFile ? await resizeImageFile(newCoverFile) : (newMediaType === 'image' ? src : photos.video);
    const item = { id, title, type: newMediaType, src, thumb, assetId };
    setVideos(current => [item, ...current]);
    setNewVideo(''); setNewMediaFile(null); setNewMediaUrl(''); setNewCoverFile(null);
  };
  const removeVideo = async (index) => {
    const item = videos[index];
    if (item?.assetId) await deleteMediaFile(item.assetId);
    if (item?.src?.startsWith('blob:')) URL.revokeObjectURL(item.src);
    setVideos(current => current.filter((_, i) => i !== index));
  };

  return <div className="app-shell">
    {!admin && <>
    <div className="announcement"><Waves size={14}/><span>วัตถุดิบทะเลสดคัดสรรทุกวัน</span><span className="announce-dot">·</span><span>เปิดทุกวัน 11:00 – 22:00</span></div>
    <header className="nav-wrap">
      <a className="brand" href="#top" onClick={e=>go(e,'top')}><span className="brand-mark"><Waves size={23}/></span><span><b>{store.name}</b><small>SEAFOOD RESTAURANT</small></span></a>
      <nav className={mobileMenu ? 'nav-links open' : 'nav-links'}>
        <a href="#story" onClick={e=>go(e,'story')}>เรื่องของเรา</a><a href="#menu" onClick={e=>go(e,'menu')}>เมนูแนะนำ</a><a href="#reviews" onClick={e=>go(e,'reviews')}>เสียงจากลูกค้า</a><a href="#visit" onClick={e=>go(e,'visit')}>แวะมาหาเรา</a>
      </nav>
      <div className="nav-actions"><a className="nav-book" href="#visit" onClick={e=>go(e,'visit')}>จองโต๊ะ <ArrowRight size={15}/></a></div>
      <button className="mobile-toggle" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="เปิดเมนู">{mobileMenu ? <X/> : <Menu/>}</button>
    </header>
    </>}

    {admin ? <Admin videos={videos} addVideo={addVideo} newVideo={newVideo} setNewVideo={setNewVideo} removeVideo={removeVideo} newMediaType={newMediaType} setNewMediaType={setNewMediaType} newMediaFile={newMediaFile} setNewMediaFile={setNewMediaFile} newMediaUrl={newMediaUrl} setNewMediaUrl={setNewMediaUrl} newCoverFile={newCoverFile} setNewCoverFile={setNewCoverFile} media={media} setMedia={setMedia} store={store} setStore={setStore} selectedReviewIds={selectedReviewIds} setSelectedReviewIds={setSelectedReviewIds}/> : <>
      <main id="top">
        <section className="hero">
          <img className="hero-image" src={media.hero} alt="บรรยากาศร้านอาหารริมทะเล" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow light"><span className="eyebrow-line"/> FRESH SEAFOOD · LOCAL FLAVORS</div>
            <h1>ทะเลให้มา<br/><em>เราเสิร์ฟสด</em></h1>
            <p>มื้อดี ๆ เริ่มจากวัตถุดิบสดจากทะเล<br/>ปรุงด้วยรสมือที่คิดถึงบ้าน</p>
            <div className="hero-cta"><a className="button button-primary" href="#menu" onClick={e=>go(e,'menu')}>ดูเมนูแนะนำ <ArrowRight size={17}/></a><a className="text-link light-link" href="#story" onClick={e=>go(e,'story')}>รู้จักร้านของเรา <ArrowDown size={15}/></a></div>
          </div>
          <div className="hero-caption"><span>01 — 03</span><i/><span>รสชาติสดใหม่จากทะเล</span></div>
          <div className="hero-stamp"><b>สดจากทะเล</b><span>สดใหม่ · EVERY DAY</span><Waves size={24}/></div>
        </section>

        <section className="trust-strip" data-reveal><div><span className="trust-icon">✳</span><b>คัดวัตถุดิบทุกเช้า</b><small>รับตรงจากชาวประมงท้องถิ่น</small></div><div><span className="trust-icon">⌂</span><b>รสมือแบบท้องถิ่น</b><small>สูตรบ้านเรา ทำจานต่อจาน</small></div><div><span className="trust-icon">♡</span><b>อิ่มใจเหมือนกินบ้าน</b><small>ต้อนรับทุกมื้อพิเศษของคุณ</small></div></section>

        <section className="story section" id="story" data-reveal><div className="story-photo"><img src={media.story} alt="อาหารทะเลสดใหม่คัดทุกวัน"/><span className="photo-note">FRESH FROM THE SEA, WITH LOVE</span></div><div className="story-copy"><div className="eyebrow"><span className="eyebrow-line"/> OUR LITTLE STORY</div><h2>รสชาติจากทะเล<br/>ที่เราอยากให้คุณจำ</h2><p>เราเชื่อว่าอาหารทะเลที่ดี เริ่มตั้งแต่การเลือกของตั้งแต่ฟ้ายังไม่สว่าง จากนั้นค่อย ๆ ปรุงให้อร่อยแบบที่คนท้องถิ่นคุ้นเคย</p><p>ไม่ต้องมีโอกาสพิเศษก็แวะมาได้ แค่มีคนที่อยากนั่งกินข้าวด้วยกันก็พอ</p><a className="text-link" href="#visit" onClick={e=>go(e,'visit')}>แวะมาทักทายกัน <ArrowRight size={16}/></a><div className="story-signature">กินดี มีความสุข <span>— ทีมร้านอาหารทะเล</span></div></div></section>

        <section className="menu-section section" id="menu" data-reveal><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> FROM OUR KITCHEN</div><h2>จานโปรดจากทะเล</h2></div><a className="text-link" href="#visit" onClick={e=>go(e,'visit')}>เมนูทั้งหมด <ArrowRight size={16}/></a></div><div className="menu-grid">{videos.map((item,i)=><article className="dish-card" key={item.id}><div className="dish-image">{item.type === 'video' && item.src ? <video className="dish-video" src={item.src} poster={item.thumb} controls playsInline preload="metadata"/> : <img src={item.type === 'image' ? (item.src || item.thumb) : item.thumb} alt={item.title}/>}<span className="dish-tag">{item.tag || (item.type === 'video' ? 'วิดีโอ' : 'เมนูแนะนำ')}</span><span className="dish-number">0{i+1}</span></div><div className="dish-meta"><div><h3>{item.title}</h3><small>{item.en || (item.type === 'video' ? 'VIDEO · FEATURED' : 'MENU · FEATURED')}</small></div>{item.price && <b>{item.price}</b>}</div></article>)}</div><p className="menu-footnote">* ราคาและเมนูอาจเปลี่ยนตามวัตถุดิบประจำวัน</p></section>

        

        <VideoReviews videos={videos} media={media} featuredVideoSrc={featuredVideoSrc}/><section className="review-section section" id="reviews" data-reveal><div className="review-top"><div><div className="eyebrow"><span className="eyebrow-line"/> KIND WORDS</div><h2>ความสุขจากโต๊ะข้าง ๆ</h2><p>เรื่องราวและความประทับใจจากลูกค้าของเรา</p></div><div className="rating-box"><strong>4.8</strong><div><div className="stars">★★★★★</div><small>คะแนนจากลูกค้า · {featuredReviews.length} รีวิวตัวอย่าง</small></div></div></div><div className="review-grid featured-review-grid">{featuredReviews.filter(review => selectedReviewIds.includes(review.id)).slice(0,5).map(review => <article className="review-card" key={review.id}><div className="review-stars">{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</div><p>“{review.text}”</p><div className="reviewer"><span className={`avatar ${review.tone}`}>{review.initials}</span><div><b>{review.name}</b><small>{review.meta}</small></div></div></article>)}<button className="review-invite" onClick={()=>{setReviewOpen(true);setReviewSent(false)}}><span className="invite-plus">+</span><b>มื้อนี้เป็นยังไงบ้าง?</b><small>แบ่งปันประสบการณ์ของคุณ</small><span className="invite-arrow"><ArrowUpRight size={18}/></span></button></div><button className="google-link review-more-button" onClick={()=>{setReviewStarFilter(0);setBrowseReviewsOpen(true)}}>ดูรีวิวเพิ่มเติม <ArrowUpRight size={14}/></button></section>

        <section className="visit-section section" id="visit" data-reveal><div className="visit-copy"><div className="eyebrow light"><span className="eyebrow-line"/> COME ON IN</div><h2>โต๊ะของคุณ<br/><em>รอคุณอยู่ที่ร้าน</em></h2><p>มื้อกลางวันสบาย ๆ หรือมื้อเย็นที่อยากใช้เวลาด้วยกัน เราเปิดเตารอทุกวัน</p><div className="visit-info"><div><MapPin size={18}/><span><b>{store.name}</b><small>{store.address}</small></span></div><div><Clock3 size={18}/><span><b>เวลาเปิด</b><small>{store.hours}</small></span></div></div><a className="button button-light" href={store.mapUrl || "https://maps.google.com/"} target="_blank" rel="noreferrer">เปิดแผนที่ <ArrowUpRight size={16}/></a><span className="visit-phone">โทรจองโต๊ะ <b>{store.phone}</b></span></div><div className="map-panel"><div className="map-grid"/><div className="map-road road-one"/><div className="map-road road-two"/><div className="map-road road-three"/><div className="map-water">ANDAMAN SEA</div><div className="map-pin"><span><Waves size={18}/></span><b>{store.name}</b><small>{store.address}</small></div><div className="map-coord">YOUR LOCATION</div></div></section>
      </main>
      <footer className="footer"><a className="brand footer-brand" href="#top" onClick={e=>go(e,'top')}><span className="brand-mark"><Waves size={22}/></span><span><b>{store.name}</b><small>SEAFOOD RESTAURANT</small></span></a><div className="footer-social"><small>ติดตามและค้นหาร้าน</small><a href={store.facebook || "https://www.facebook.com/"} target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={12}/></a><a href={store.tiktok || "https://www.tiktok.com/"} target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={12}/></a><a href={store.mapUrl || "https://maps.google.com/"} target="_blank" rel="noreferrer">แผนที่ร้าน <ArrowUpRight size={12}/></a></div><span>© 2026 {store.name}</span></footer>
    </>}

    {reviewOpen && <div className="modal-backdrop" onClick={()=>setReviewOpen(false)}><div className="review-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setReviewOpen(false)}><X size={18}/></button>{reviewSent ? <div className="sent-state"><span>✓</span><h3>ขอบคุณที่แบ่งปันนะ</h3><p>รีวิวของคุณช่วยให้เราเสิร์ฟมื้อดี ๆ ได้ต่อไป</p><button className="button button-primary" onClick={()=>setReviewOpen(false)}>เรียบร้อย</button></div> : <><div className="eyebrow"><span className="eyebrow-line"/> YOUR EXPERIENCE</div><h3>มื้อนี้เป็นยังไงบ้าง?</h3><p>แตะดาวเพื่อให้คะแนนประสบการณ์ของคุณ</p><div className="rating-picker">{[1,2,3,4,5].map(n=><button key={n} onClick={()=>setRating(n)} className={n<=rating?'selected':''}><Star fill="currentColor" size={30}/></button>)}</div><textarea placeholder="เล่าให้เราฟังหน่อย..." rows="4"/><button className="button button-primary modal-submit" onClick={()=>setReviewSent(true)}>ส่งรีวิว <ArrowRight size={16}/></button><small className="mock-note">ตัวอย่างหน้าระบบรีวิวในแพ็กเกจ B</small></>}</div></div>}
    {browseReviewsOpen && <div className="modal-backdrop review-browse-backdrop" onClick={()=>setBrowseReviewsOpen(false)}><div className="review-modal review-browse-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setBrowseReviewsOpen(false)} aria-label="ปิด"><X size={18}/></button><div className="eyebrow"><span className="eyebrow-line"/> CUSTOMER REVIEWS</div><h3>รีวิวจากลูกค้า</h3><p>เลือกดูรีวิวตามคะแนนดาว</p><div className="review-filter" aria-label="กรองรีวิวตามดาว"><button className={reviewStarFilter===0?'active':''} onClick={()=>setReviewStarFilter(0)}>ทั้งหมด</button>{[5,4,3,2,1].map(stars=><button key={stars} className={reviewStarFilter===stars?'active':''} onClick={()=>setReviewStarFilter(stars)}><Star size={13} fill="currentColor"/> {stars}</button>)}</div><div className="review-browse-list">{featuredReviews.filter(review=>reviewStarFilter===0||review.rating===reviewStarFilter).map(review=><article className="review-browse-item" key={review.id}><div className="review-browse-top"><b>{review.name}</b><small>{review.meta}</small></div><div className="review-stars">{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</div><p>{review.text}</p></article>)}{featuredReviews.filter(review=>reviewStarFilter===0||review.rating===reviewStarFilter).length===0&&<div className="review-empty">ยังไม่มีรีวิวคะแนนนี้</div>}</div></div></div>}
  </div>;
}

function MediaManager({media, setMedia}) {
  const [draft, setDraft] = useState(media);
  const [message, setMessage] = useState('');
  const [videoFile, setVideoFile] = useState(null);
  const change = (key, value) => setDraft(current => ({ ...current, [key]: value }));
  const upload = async (key, file) => {
    if (!file) return;
    try { change(key, await resizeImageFile(file)); setMessage('เลือกรูปแล้ว อย่าลืมกดบันทึก'); }
    catch { setMessage('อ่านไฟล์ภาพไม่สำเร็จ'); }
  };
  const save = async (event) => {
    event.preventDefault();
    try {
      const next = { ...draft };
      if (videoFile) { next.videoAssetId = `featured-video-${crypto.randomUUID()}`; await storeMediaFile(next.videoAssetId, videoFile); setVideoFile(null); }
      setDraft(next); setMedia(next); setMessage('บันทึกแล้ว ภาพและวิดีโอหน้าเว็บอัปเดตแล้ว');
    } catch { setMessage('บันทึกไฟล์วิดีโอไม่สำเร็จ ลองเลือกไฟล์ใหม่อีกครั้ง'); }
  };
  const imageField = (key, title) => <div className={`media-edit-card${key==='video'?' video-cover-card':''}`} key={key}><img src={draft[key]} alt="ตัวอย่างภาพ"/><div className="media-edit-body"><b>{title}</b><label>URL ภาพปก<input value={draft[key].startsWith('data:') ? '' : draft[key]} placeholder="https://..." onChange={e=>change(key,e.target.value)}/></label><label className="upload-image">หรือเลือกรูปจากเครื่อง<input type="file" accept="image/*" onChange={e=>upload(key,e.target.files?.[0])}/></label>{key==='video'&&<div className="video-cover-fields"><label>ชื่อวิดีโอ<input value={draft.videoTitle} onChange={e=>change('videoTitle',e.target.value)}/></label><label>ลิงก์วิดีโอ YouTube<input value={draft.videoUrl} placeholder="https://..." onChange={e=>{change('videoUrl',e.target.value);if(e.target.value){setVideoFile(null);change('videoAssetId','')}}}/></label><label className="upload-video-file">หรือเลือกไฟล์วิดีโอ<input type="file" accept="video/*" onChange={e=>{const file=e.target.files?.[0]||null;setVideoFile(file);if(file){change('videoUrl','');change('videoAssetId','')}}}/></label>{(videoFile?.name||draft.videoAssetId)&&<small className="selected-video-file">{videoFile?.name || 'มีไฟล์วิดีโอบันทึกไว้แล้ว'}</small>}</div>}</div></div>;
  return <div className="media-manager" id="admin-media"><div className="panel-heading"><div><h2>ภาพและวิดีโอหน้าเว็บ</h2><p>แก้ไขสื่อในส่วน Hero, เรื่องของเรา และวิดีโอตัวอย่าง</p></div><span className="panel-badge">หน้าแรก</span></div><form onSubmit={save}><div className="media-edit-grid">{imageField('hero','ภาพหน้าปก (Hero)')}{imageField('story','ภาพเรื่องราวร้าน')}{imageField('video','ภาพปกวิดีโอ')}</div><div className="media-save-row"><small>{message || 'ไฟล์ภาพที่อัปโหลดจะย่อขนาดและบันทึกไว้ในเบราว์เซอร์นี้'}</small><button type="submit">บันทึกสื่อ</button></div></form></div>;
}

function getYouTubeEmbed(url) {
  try {
    const parsed = new URL(url);
    const id = parsed.hostname.includes('youtu.be') ? parsed.pathname.slice(1) : parsed.searchParams.get('v') || parsed.pathname.match(/\/embed\/([^/]+)/)?.[1] || parsed.pathname.match(/\/shorts\/([^/]+)/)?.[1];
    return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : '';
  } catch { return ''; }
}

function VideoReviews({videos, media, featuredVideoSrc}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const uploadedClip = videos.find(item => item.type === 'video' && item.src);
  const source = media.videoUrl || featuredVideoSrc || uploadedClip?.src || '';
  const title = media.videoTitle || uploadedClip?.title || 'คลิปรีวิวจากร้าน';
  const embedUrl = getYouTubeEmbed(source);
  const directVideo = /^(blob:|data:video\/)/i.test(source) || /\.(mp4|webm|ogg)(?:[?#].*)?$/i.test(source);
  const canPlayInline = Boolean(embedUrl || directVideo);
  const play = () => { if (canPlayInline) setIsPlaying(true); else if (source) window.open(source, '_blank', 'noopener,noreferrer'); };
  return <section className="video-section" data-reveal>
    <div className="video-copy"><div className="eyebrow light"><span className="eyebrow-line"/> CUSTOMER STORIES</div><h2>คลิปรีวิว<br/><em>จากมื้อจริง</em></h2><p>บรรยากาศและเรื่องราวจากร้าน ถ่ายทอดผ่านคลิปที่คัดสรรมาให้ชม</p>{canPlayInline && <button className="video-button" onClick={play}><span><Play size={16} fill="currentColor"/></span>เล่นคลิปรีวิว</button>}</div>
    <div className="video-review-grid"><div className="video-review-player">{isPlaying && embedUrl ? <iframe src={embedUrl} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/> : isPlaying && directVideo ? <video src={source} poster={media.video} controls autoPlay playsInline/> : <button className={`video-preview${canPlayInline ? '' : ' is-placeholder'}`} onClick={play} aria-label={canPlayInline ? `เล่น ${title}` : 'ภาพปกคลิปรีวิว'}><img src={media.video} alt="ภาพปกคลิปรีวิว"/><span className="video-play"><Play size={20} fill="currentColor"/></span><span className="video-label"><span>VIDEO</span><b>{title}</b><small>{canPlayInline ? 'รับชมคลิปรีวิว' : 'วิดีโอตัวอย่าง · ตั้งค่าลิงก์คลิปได้ในแอดมิน'}</small></span></button>}</div></div>
  </section>;
}

function Admin({videos, addVideo, newVideo, setNewVideo, removeVideo, newMediaType, setNewMediaType, newMediaFile, setNewMediaFile, newMediaUrl, setNewMediaUrl, newCoverFile, setNewCoverFile, media, setMedia, store, setStore, selectedReviewIds, setSelectedReviewIds}) {
  const [activeSection, setActiveSection] = useState('overview');
  const [storeSaved, setStoreSaved] = useState(false);
  const [storeDraft, setStoreDraft] = useState(store);
  const [reviewAdminFilter, setReviewAdminFilter] = useState(0);
  const selectSection = (key, id) => { setActiveSection(key); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  return <main className="admin-page"><div className="admin-sidebar"><div className="admin-logo"><span className="brand-mark"><Waves size={21}/></span><span><b>SEAFOOD RESTAURANT</b><small>CONTENT STUDIO</small></span></div><div className="admin-nav-label">WORKSPACE</div><button onClick={()=>selectSection('overview','admin-overview')} className={`admin-nav ${activeSection==='overview'?'active':''}`}>▦ <span>ภาพรวม</span></button><button onClick={()=>selectSection('videos','admin-videos')} className={`admin-nav ${activeSection==='videos'?'active':''}`}>▶ <span>จัดการภาพ/วิดีโอ</span><span className="nav-count">{videos.length}</span></button><button onClick={()=>selectSection('media','admin-media')} className={`admin-nav ${activeSection==='media'?'active':''}`}>▧ <span>ภาพหน้าแรก</span></button><button onClick={()=>selectSection('reviews','admin-reviews')} className={`admin-nav ${activeSection==='reviews'?'active':''}`}>☆ <span>รีวิวจากลูกค้า</span></button><button onClick={()=>selectSection('store','admin-store')} className={`admin-nav ${activeSection==='store'?'active':''}`}>⚙ <span>ข้อมูลร้าน</span></button><div className="admin-user"><span className="avatar avatar-peach">F</span><span><b>ผู้ดูแลร้าน</b><small>ผู้ดูแลระบบ</small></span><span className="user-dots">···</span></div></div><div className="admin-main"><div className="admin-topbar" id="admin-overview"><div><div className="breadcrumb">Admin <span>/</span> {activeSection==='videos'?'จัดการวิดีโอ':activeSection==='reviews'?'รีวิวจากลูกค้า':activeSection==='store'?'ข้อมูลร้าน':'ภาพรวม'}</div><h1>สวัสดี, ทีมร้านของคุณ 👋</h1><p>นี่คือสิ่งที่เกิดขึ้นกับเว็บไซต์ของคุณวันนี้</p></div><div className="admin-top-actions"><span className="live-badge"><i/> เว็บไซต์ออนไลน์</span><a className="admin-back" href="/">← กลับหน้าเว็บไซต์</a></div></div><div className="admin-stats"><div className="stat-card"><small>ผู้เข้าชมเว็บไซต์ <span>↗ 12.8%</span></small><b>2,481</b><div className="sparkline">▁▂▂▃▂▄▃▅▄▆▅▇</div></div><div className="stat-card"><small>คะแนนรีวิวเฉลี่ย <span>↗ 0.2</span></small><b>4.8 <em>/ 5.0</em></b><div className="stat-stars">★★★★★ <i>1,280 รีวิว</i></div></div><div className="stat-card"><small>วิดีโอทั้งหมด <span className="neutral-stat">รายการ</span></small><b>{videos.length.toString().padStart(2,'0')} <em>วิดีโอ</em></b><div className="stat-note">อัปเดตล่าสุดวันนี้</div></div></div><section className="admin-panel" id="admin-videos"><div className="panel-heading"><div><h2>จัดการเมนูและสื่อ</h2><p>เพิ่มภาพหรือวิดีโอให้แสดงเป็นการ์ดในส่วนเมนูแนะนำ</p></div><span className="panel-badge">หน้าเว็บ /menu</span></div><form className="add-video media-upload-form" onSubmit={addVideo}><input className="media-title-input" value={newVideo} onChange={e=>setNewVideo(e.target.value)} placeholder="ชื่อภาพหรือวิดีโอ"/><select value={newMediaType} onChange={e=>{setNewMediaType(e.target.value);setNewMediaFile(null)}}><option value="video">วิดีโอ</option><option value="image">ภาพ</option></select><label className="file-pick">เลือกไฟล์<input type="file" accept={newMediaType==='video'?'video/*':'image/*'} onChange={e=>setNewMediaFile(e.target.files?.[0] || null)}/></label><input className="media-url-input" value={newMediaUrl} onChange={e=>setNewMediaUrl(e.target.value)} placeholder="หรือวาง URL ของสื่อ"/><label className="file-pick">ภาพปก<input type="file" accept="image/*" onChange={e=>setNewCoverFile(e.target.files?.[0] || null)}/></label><button type="submit">+ เพิ่มสื่อ</button></form><p className="media-storage-note">ไฟล์ที่อัปโหลดในเดโมนี้เก็บไว้ในเบราว์เซอร์เครื่องนี้</p><div className="video-list">{videos.map((v,i)=><div className="video-row" key={v.id}><span className="drag">⠿</span><span className="video-thumb" style={{backgroundImage:'url('+(v.thumb || photos.crab)+')'}}>{v.type === 'video' ? <Play size={12} fill="white"/> : <span className="image-type-mark">ภาพ</span>}</span><span className="video-title"><b>{v.title}</b><small>{v.type === 'video' ? 'วิดีโอ' : 'ภาพ'} · อัปเดตล่าสุดวันนี้</small></span><span className="published"><i/> เผยแพร่</span><button className="row-menu" onClick={()=>removeVideo(i)} title="ลบสื่อ">···</button></div>)}</div></section><section className="admin-panel standalone-media-panel"><MediaManager media={media} setMedia={setMedia}/><div className="panel-footer">แสดงบนหน้าเว็บไซต์ <span className="toggle-on"><i/></span></div></section><div className="admin-bottom"><section className="admin-panel mini-panel" id="admin-reviews"><div className="panel-heading"><div><h2>รีวิวที่แสดงบนหน้าเว็บ</h2><p>เลือกได้สูงสุด 5 รีวิว · แสดงตามลำดับรายการ</p></div><span className="panel-badge">{selectedReviewIds.length}/5 ที่เลือก</span></div><div className="admin-review-filters"><button type="button" className={reviewAdminFilter===0?'active':''} onClick={()=>setReviewAdminFilter(0)}>ทั้งหมด</button>{[5,4,3,2,1].map(stars=><button type="button" key={stars} className={reviewAdminFilter===stars?'active':''} onClick={()=>setReviewAdminFilter(stars)}><Star size={13} fill="currentColor"/> {stars} ดาว <small>({featuredReviews.filter(review=>review.rating===stars).length})</small></button>)}</div><div className="featured-review-options">{featuredReviews.filter(review=>reviewAdminFilter===0||review.rating===reviewAdminFilter).map(review => { const checked = selectedReviewIds.includes(review.id); return <label className={`featured-review-option${checked ? " selected" : ""}`} key={review.id}><input type="checkbox" checked={checked} onChange={event => { if (event.target.checked) { if (selectedReviewIds.length < 5) setSelectedReviewIds(current => [...current, review.id]); } else setSelectedReviewIds(current => current.filter(id => id !== review.id)); }}/><span className={`avatar ${review.tone}`}>{review.initials}</span><span className="featured-review-text"><b>{review.name}<span className="mini-stars">{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</span></b><small>{review.text}</small></span><span className="review-time">{checked ? "แสดง" : "ซ่อน"}</span></label>; })}</div><p className="review-admin-note">ตัวอย่างรีวิวสำหรับ mockup · การเลือกจะบันทึกไว้ในเบราว์เซอร์นี้</p></section></div><section className="admin-panel store-settings" id="admin-store"><div className="panel-heading"><div><h2>ข้อมูลร้าน</h2><p>ข้อมูลที่แสดงในเว็บไซต์และหน้าติดต่อร้าน</p></div></div><form className="store-form" onSubmit={e=>{e.preventDefault();setStore(storeDraft);setStoreSaved(true)}}><label>ชื่อร้าน<input value={storeDraft.name} onChange={e=>{setStore(current=>({...current,name:e.target.value}));setStoreSaved(false)}}/></label><label>เบอร์โทรศัพท์<input value={storeDraft.phone} onChange={e=>{setStore(current=>({...current,phone:e.target.value}));setStoreSaved(false)}}/></label><label className="store-wide">ที่อยู่<input value={storeDraft.address} onChange={e=>{setStore(current=>({...current,address:e.target.value}));setStoreSaved(false)}}/></label><label>เวลาเปิด<input value={storeDraft.hours} onChange={e=>{setStore(current=>({...current,hours:e.target.value}));setStoreSaved(false)}}/></label><label>ลิงก์ Facebook<input type="url" value={storeDraft.facebook} placeholder="https://facebook.com/..." onChange={e=>{setStore(current=>({...current,facebook:e.target.value}));setStoreSaved(false)}}/></label><label>ลิงก์ TikTok<input type="url" value={storeDraft.tiktok} placeholder="https://tiktok.com/@..." onChange={e=>{setStore(current=>({...current,tiktok:e.target.value}));setStoreSaved(false)}}/></label><label>ลิงก์แผนที่ร้าน<input type="url" value={storeDraft.mapUrl} placeholder="https://maps.google.com/..." onChange={e=>{setStore(current=>({...current,mapUrl:e.target.value}));setStoreSaved(false)}}/></label><button type="submit">{storeSaved?'บันทึกแล้ว ✓':'บันทึกข้อมูลร้าน'}</button></form></section><div className="admin-footnote">ตัวอย่างหลังบ้าน · ปรับใช้กับข้อมูลร้านของคุณได้</div></div></main>
}

createRoot(document.getElementById('root')).render(<App/>);
