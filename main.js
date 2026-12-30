/* ============================================================================
   THE CORUS HOTEL — CONNAUGHT PLACE, NEW DELHI
   Smooth 3D Double-Door Scroll Reveal, Room Selector, Nearby Filter & Booking
   ============================================================================ */

const SUITES = {
  elite: {
    name: 'Elite Room',
    door: 'Door 101 · Signature Essential',
    price: 3986,
    desc: 'Calm, warmly proportioned accommodation designed for restful stays in central Delhi. Outfitted with air conditioning, dark wood furnishings, LCD satellite TV, study desk, and an attached bathroom with hot and cold shower.',
    features: [
      'Welcome Drink on Arrival',
      'Complimentary Wi-Fi',
      'Tea & Coffee Maker',
      'Electronic Safe',
      'Work / Study Table',
      'Two Mineral Water Bottles',
    ],
  },
  deluxe: {
    name: 'Deluxe Room',
    door: 'Door 204 · 20.81 sq. m. Double',
    price: 4311,
    desc: 'Generous 20.81 sq. m. double rooms balancing warm timber tones with soft Delhi afternoon light. Complete with climate control, satellite LCD TV, writing desk, electronic safe, and modern en-suite hot/cold shower.',
    features: [
      'Approx. 20.81 sq. m. Space',
      'Welcome Drink on Arrival',
      'Complimentary Wi-Fi',
      'Tea & Coffee Maker',
      'Electronic Safe & Desk',
      'Two Mineral Water Bottles',
    ],
  },
  premium: {
    name: 'Premium Room',
    door: 'Door 302 · Elevated Retreat',
    price: 4311,
    desc: 'Quiet, polished comfort just above the bustle of Inner Circle. Thoughtfully appointed with plush bedding, direct-dial telephone, complimentary wireless internet, tea/coffee facilities, and attentive 24-hour front desk support.',
    features: [
      'Welcome Drink on Arrival',
      'Business Writing Desk',
      'Complimentary Wi-Fi',
      'Tea & Coffee Maker',
      'Electronic Safe',
      'Direct-Dial Telephone',
    ],
  },
  club: {
    name: 'Club Room',
    door: 'Door 408 · Signature Executive',
    price: 5936,
    desc: 'Our most spacious stay at B-49 Inner Circle. Designed with rich walnut paneling, relaxed lounge seating, full executive work amenities, and immediate access to OTB Dining and Middle Connaught Place.',
    features: [
      'Signature Executive Styling',
      'Welcome Drink on Arrival',
      'Complimentary Wi-Fi',
      'Tea & Coffee Maker',
      'Electronic Safe',
      'Priority Front Desk Care',
    ],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('site-header');
  const scrollFill = document.getElementById('scroll-line-fill');

  // 3D Hotel Door Scroll Elements
  const doorTrack = document.getElementById('entrance');
  const doorLeft = document.getElementById('door-left');
  const doorRight = document.getElementById('door-right');
  const doorwaySurround = document.getElementById('doorway-surround');
  const doorTitle = document.getElementById('door-title-overlay');
  const doorHint = document.getElementById('door-scroll-hint');
  const lobbyImg = document.getElementById('lobby-reveal-img');
  const lobbyContent = document.getElementById('lobby-reveal-content');

  let smoothDoorProgress = 0;
  let targetDoorProgress = 0;

  const updateScrollTargets = () => {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollFill) {
      scrollFill.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / maxScroll)).toFixed(4)})`;
    }
    header?.classList.toggle('is-scrolled', scrollY > 36);

    if (doorTrack) {
      const scrollable = Math.max(1, doorTrack.offsetHeight - window.innerHeight);
      targetDoorProgress = Math.min(1, Math.max(0, scrollY / scrollable));
    }
  };

  const applyDoorAnimation = (p) => {
    if (!doorLeft || !doorRight) return;

    // 0.00 -> 0.22: Headline plate gracefully lifts & fades away
    const plateFade = Math.max(0, Math.min(1, p / 0.22));
    if (doorTitle) {
      doorTitle.style.opacity = (1 - plateFade).toFixed(3);
      doorTitle.style.transform = `translateY(${(-plateFade * 36).toFixed(1)}px) scale(${(1 - plateFade * 0.04).toFixed(3)})`;
      doorTitle.style.pointerEvents = plateFade > 0.7 ? 'none' : 'auto';
    }
    if (doorHint) {
      doorHint.style.opacity = Math.max(0, 1 - p * 4.5).toFixed(3);
    }

    // 0.08 -> 0.78: Double walnut doors swing outward in true 3D perspective
    const rawOpen = Math.max(0, Math.min(1, (p - 0.08) / 0.68));
    // Smooth cubic ease-in-out
    const easedOpen = rawOpen < 0.5
      ? 4 * rawOpen * rawOpen * rawOpen
      : 1 - Math.pow(-2 * rawOpen + 2, 3) / 2;

    const angle = easedOpen * 106; // swings open cleanly past 90°
    doorLeft.style.transform = `rotateY(${(-angle).toFixed(2)}deg)`;
    doorRight.style.transform = `rotateY(${angle.toFixed(2)}deg)`;

    // 0.45 -> 0.92: Subtle step-through zoom on the doorway surround & fade out cleanly
    const stepIn = Math.max(0, Math.min(1, (p - 0.42) / 0.48));
    if (doorwaySurround) {
      const scale = 1 + stepIn * 0.58;
      doorwaySurround.style.transform = `scale(${scale.toFixed(3)})`;
      doorwaySurround.style.opacity = (1 - Math.max(0, (p - 0.74) / 0.22)).toFixed(3);
    }

    // Sunlit lobby parallax settles into place behind the opening doors
    if (lobbyImg) {
      lobbyImg.style.transform = `scale(${(1.12 - easedOpen * 0.1).toFixed(3)})`;
    }
    if (lobbyContent) {
      const lobbyAlpha = Math.max(0, Math.min(1, (p - 0.48) / 0.34));
      lobbyContent.style.opacity = lobbyAlpha.toFixed(3);
      lobbyContent.style.transform = `translateY(${((1 - lobbyAlpha) * 26).toFixed(1)}px) scale(${(0.96 + lobbyAlpha * 0.04).toFixed(3)})`;
    }
  };

  let lastTime = performance.now();
  const loop = (now) => {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const damp = reducedMotion ? 1 : 1 - Math.exp(-9.5 * dt);
    smoothDoorProgress += (targetDoorProgress - smoothDoorProgress) * damp;
    applyDoorAnimation(smoothDoorProgress);
    requestAnimationFrame(loop);
  };

  window.addEventListener('scroll', updateScrollTargets, { passive: true });
  window.addEventListener('resize', updateScrollTargets);
  updateScrollTargets();
  applyDoorAnimation(targetDoorProgress);
  requestAnimationFrame(loop);

  // Active nav link highlight
  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
  const navSections = navLinks.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === entry.target.id));
        }
      });
    },
    { rootMargin: '-38% 0px -52% 0px' }
  );
  navSections.forEach((sec) => navObserver.observe(sec));

  // Scroll reveal observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Mobile Menu
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeMenu = () => {
    menuBtn?.classList.remove('is-open');
    mobileMenu?.classList.remove('is-open');
    menuBtn?.setAttribute('aria-expanded', 'false');
    mobileMenu?.setAttribute('aria-hidden', 'true');
  };
  menuBtn?.addEventListener('click', () => {
    const open = !mobileMenu.classList.contains('is-open');
    menuBtn.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  });
  document.querySelectorAll('[data-mobile-link]').forEach((a) => a.addEventListener('click', closeMenu));

  // Numbered Suite Door Selector
  document.querySelectorAll('[data-suite]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.suite;
      const data = SUITES[key];
      if (!data) return;

      document.querySelectorAll('[data-suite]').forEach((el) => el.classList.toggle('is-active', el.dataset.suite === key));
      document.querySelectorAll('[data-suite-img]').forEach((img) => img.classList.toggle('is-active', img.dataset.suiteImg === key));

      document.getElementById('suite-door-tag').textContent = data.door;
      document.getElementById('suite-name').textContent = data.name;
      document.getElementById('suite-price').textContent = `₹${data.price.toLocaleString('en-IN')}`;
      document.getElementById('suite-desc').textContent = data.desc;
      document.getElementById('suite-features').innerHTML = data.features.map((f) => `<li>${f}</li>`).join('');

      const bookBtn = document.getElementById('suite-book-btn');
      bookBtn.textContent = `Book ${data.name}`;
      bookBtn.setAttribute('data-open-booking', data.name);
    });
  });

  // Places to Visit Nearby Filter
  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.place-card').forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        card.classList.toggle('is-hidden', filter !== 'all' && !cats.includes(filter));
      });
    });
  });

  // Reservation Drawer & Live Tariff Calculation
  const modal = document.getElementById('booking-modal');
  const form = document.getElementById('booking-form');
  const confirmView = document.getElementById('confirm-view');
  const errorBox = document.getElementById('booking-error');
  const roomSelect = document.getElementById('booking-room');
  const checkinInput = document.getElementById('booking-checkin');
  const checkoutInput = document.getElementById('booking-checkout');
  const roomsCount = document.getElementById('booking-rooms-count');

  const fmt = (d) => d.toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const out = new Date(tomorrow);
  out.setDate(out.getDate() + 2);
  checkinInput.min = fmt(new Date());
  checkinInput.value = fmt(tomorrow);
  checkoutInput.min = fmt(tomorrow);
  checkoutInput.value = fmt(out);

  const updateEstimate = () => {
    const opt = roomSelect.options[roomSelect.selectedIndex];
    const rate = Number(opt?.dataset.rate || 3986);
    const diff = new Date(checkoutInput.value) - new Date(checkinInput.value);
    const nights = Number.isFinite(diff) && diff > 0 ? Math.round(diff / 86400000) : 1;
    const qty = Number(roomsCount.value || 1);
    const total = rate * nights * qty;

    document.getElementById('est-summary').textContent =
      `${roomSelect.value} × ${nights} night${nights > 1 ? 's' : ''}${qty > 1 ? ` × ${qty}` : ''}`;
    document.getElementById('est-base').textContent = `₹${total.toLocaleString('en-IN')}`;
    document.getElementById('est-total').textContent = `₹${total.toLocaleString('en-IN')}`;
    return { nights, qty, total };
  };

  const openModal = (roomName) => {
    closeMenu();
    if (roomName) roomSelect.value = roomName;
    form.style.display = 'block';
    confirmView.classList.remove('is-visible');
    errorBox.classList.remove('is-visible');
    updateEstimate();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-booking]');
    if (trigger) openModal(trigger.getAttribute('data-open-booking'));
  });

  document.getElementById('booking-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('confirm-done-btn')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  [roomSelect, checkinInput, checkoutInput, roomsCount].forEach((el) =>
    el?.addEventListener('change', updateEstimate)
  );

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('booking-name').value.trim();
    const email = document.getElementById('booking-email').value.trim();
    const phone = document.getElementById('booking-phone').value.trim();

    if (!name || !email || !phone) {
      errorBox.textContent = 'Please complete your name, email address, and phone number.';
      errorBox.classList.add('is-visible');
      return;
    }
    if (!email.includes('@')) {
      errorBox.textContent = 'Please enter a valid email address.';
      errorBox.classList.add('is-visible');
      return;
    }
    if (new Date(checkoutInput.value) <= new Date(checkinInput.value)) {
      errorBox.textContent = 'Check-out date must be after check-in date.';
      errorBox.classList.add('is-visible');
      return;
    }

    errorBox.classList.remove('is-visible');
    const { nights, qty, total } = updateEstimate();
    const ref = `CRS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('confirm-ref').textContent = ref;
    document.getElementById('confirm-summary').textContent =
      `Thank you, ${name}. Your reservation inquiry for ${qty} × ${roomSelect.value} (${nights} night${nights > 1 ? 's' : ''}, est. ₹${total.toLocaleString('en-IN')}) has been noted for our Connaught Place front desk.`;
    form.style.display = 'none';
    confirmView.classList.add('is-visible');
  });
});
