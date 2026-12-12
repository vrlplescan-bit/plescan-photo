document.addEventListener('DOMContentLoaded', () => {
  // Text în limba aleasă (i18n.js); fără i18n rămâne engleza.
  const tr = (k, n) => (window.I18N ? window.I18N.t(k, n) : k);

  // Filtru galerie
  const filters = document.querySelectorAll('.filter');
  const sessionGroups = document.querySelectorAll('.session-group');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      sessionGroups.forEach(g => {
        const show = cat === 'all' || g.dataset.cat === cat;
        g.classList.toggle('hidden', !show);
      });
    });
  });

  // Afișează întâi o selecție scurtă din fiecare ședință.
  sessionGroups.forEach(group => {
    // Primele 3 poze din ședință se văd; restul apar la „Arată încă”.
    const allPhotos = [...group.querySelectorAll('.photo')];
    if (allPhotos.length <= 3) return;
    allPhotos.slice(3).forEach(p => p.classList.add('is-extra'));
    group.querySelectorAll('.gallery, .gallery-featured').forEach(box => {
      if (box.querySelector('.photo') && !box.querySelector('.photo:not(.is-extra)')) box.classList.add('is-extra');
    });

    group.classList.add('is-collapsed');
    const more = document.createElement('button');
    more.className = 'session-more';
    more.type = 'button';
    const extra = allPhotos.length - 3;
    const label = () => group.classList.contains('is-collapsed') ? tr('more', extra) : tr('less');
    more.textContent = label();
    document.addEventListener('langchange', () => { more.textContent = label(); });
    more.setAttribute('aria-expanded', 'false');
    group.appendChild(more);

    more.addEventListener('click', () => {
      const isCollapsed = group.classList.toggle('is-collapsed');
      more.textContent = label();
      more.setAttribute('aria-expanded', String(!isCollapsed));
    });
  });

  // Lightbox cu navigare săgeți
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let lbPhotos = [];
  let lbIndex = 0;
  let lastFocusedElement = null;

  function getVisiblePhotos() {
    return Array.from(document.querySelectorAll('.photo:not(.edit-pair)')).filter(p => {
      const group = p.closest('.session-group');
      return (!group || !group.classList.contains('hidden')) && getComputedStyle(p).display !== 'none';
    });
  }

  function openLightbox(index) {
    lbPhotos = getVisiblePhotos();
    lbIndex = index;
    lastFocusedElement = document.activeElement;
    lbImg.src = lbPhotos[lbIndex].querySelector('img').src;
    lbImg.alt = lbPhotos[lbIndex].querySelector('img').alt;
    lightbox.classList.add('open');
    document.body.classList.add('lightbox-open');
    lightbox.setAttribute('aria-hidden', 'false');
    lbClose.focus();
  }

  function showLbPhoto(index) {
    lbIndex = (index + lbPhotos.length) % lbPhotos.length;
    lbImg.src = lbPhotos[lbIndex].querySelector('img').src;
    lbImg.alt = lbPhotos[lbIndex].querySelector('img').alt;
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.classList.remove('lightbox-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lastFocusedElement?.focus();
  }

  document.querySelectorAll('.photo:not(.edit-pair)').forEach(p => {
    const img = p.querySelector('img');
    p.tabIndex = 0;
    p.setAttribute('role', 'button');
    p.setAttribute('aria-label', `Open photo: ${img.alt}`);
    p.addEventListener('click', () => {
      const visible = getVisiblePhotos();
      openLightbox(visible.indexOf(p));
    });
    p.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        const visible = getVisiblePhotos();
        openLightbox(visible.indexOf(p));
      }
    });
  });

  lbPrev.addEventListener('click', e => { e.stopPropagation(); showLbPhoto(lbIndex - 1); });
  lbNext.addEventListener('click', e => { e.stopPropagation(); showLbPhoto(lbIndex + 1); });

  document.querySelectorAll('.review-screenshot').forEach(r => {
    r.addEventListener('click', () => {
      lbPhotos = [];
      lbImg.src = r.querySelector('img').src;
      lbImg.alt = r.querySelector('img').alt;
      lightbox.classList.add('open');
      document.body.classList.add('lightbox-open');
      lightbox.setAttribute('aria-hidden', 'false');
      lastFocusedElement = document.activeElement;
      lbClose.focus();
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') showLbPhoto(lbIndex - 1);
    if (e.key === 'ArrowRight') showLbPhoto(lbIndex + 1);
    if (e.key === 'Escape') closeLightbox();
  });

  // Meniu mobil
  const toggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.nav-list');
  toggle?.addEventListener('click', () => {
    navList.classList.toggle('open');
    if (navList.classList.contains('open')) {
      Object.assign(navList.style, {
        display: 'flex',
        flexDirection: 'column',
        position: 'absolute',
        top: '60px',
        right: '20px',
        background: '#3d2817',
        padding: '20px',
        borderRadius: '6px',
        gap: '16px'
      });
    } else {
      navList.style.display = '';
    }
    toggle.setAttribute('aria-expanded', String(navList.classList.contains('open')));
  });

  navList?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
      navList.style.display = '';
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Reveal la scroll — înainte de Firebase, ca secțiunile să apară și dacă Firebase nu se încarcă
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.about-card, .about-text, .service-card, .promo, .review, .gear-item')
    .forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });

  // ══ FIREBASE ══ (dacă SDK-ul lipsește — adblocker, rețea — restul site-ului merge mai departe)
  if (typeof firebase === 'undefined') {
    console.warn('Firebase nu s-a încărcat; like-urile și recenziile sunt dezactivate.');
    const authBoxEl = document.getElementById('authBox');
    if (authBoxEl) authBoxEl.style.display = 'none';
    return;
  }
  try {
  const firebaseConfig = {
    apiKey: "AIzaSyA8j3q3Xt0Hju35ZetbKOExKuWFXSWqXnE",
    authDomain: "plescan-photo.firebaseapp.com",
    databaseURL: "https://plescan-photo-default-rtdb.firebaseio.com",
    projectId: "plescan-photo",
    storageBucket: "plescan-photo.firebasestorage.app",
    messagingSenderId: "387242726555",
    appId: "1:387242726555:web:3ff072e37e7517a857a23e"
  };
  firebase.initializeApp(firebaseConfig);
  const db = firebase.database();
  const auth = firebase.auth();
  const provider = new firebase.auth.GoogleAuthProvider();

  // Elemente auth
  const authBox = document.getElementById('authBox');
  const authUser = document.getElementById('authUser');
  const googleSignIn = document.getElementById('googleSignIn');
  const signOutBtn = document.getElementById('signOutBtn');
  const reviewFormEl = document.getElementById('reviewForm');
  const alreadyReviewed = document.getElementById('alreadyReviewed');

  // Utilizatorul curent (sincronizat cu auth)
  let currentUser = null;

  // Buton Google Sign-In
  googleSignIn?.addEventListener('click', () => {
    auth.signInWithPopup(provider).catch(err => console.error(err));
  });

  // Deconectare
  signOutBtn?.addEventListener('click', () => auth.signOut());

  // Schimbare stare autentificare
  auth.onAuthStateChanged(async user => {
    currentUser = user;
    refreshLikeButtons();

    if (user) {
      authBox.style.display = 'none';
      authUser.style.display = 'flex';
      document.getElementById('userAvatar').src = user.photoURL || '';
      document.getElementById('userName').textContent = user.displayName || user.email;

      const snap = await db.ref('recenzii/' + user.uid).get();
      if (snap.exists()) {
        reviewFormEl.style.display = 'none';
        alreadyReviewed.style.display = 'block';
        formSuccess.style.display = 'none';
      } else {
        reviewFormEl.style.display = 'block';
        alreadyReviewed.style.display = 'none';
      }
    } else {
      authBox.style.display = 'block';
      authUser.style.display = 'none';
      reviewFormEl.style.display = 'none';
      alreadyReviewed.style.display = 'none';
      formSuccess.classList.remove('visible');
    }
  });

  // ══ LIKES ══
  function photoKey(photo) {
    const src = photo.querySelector('img').getAttribute('src');
    return src.replace(/[.#$[\]/\s%:?=&+]/g, '_').replace(/_+/g, '_').slice(0, 120);
  }

  function refreshLikeButtons() {
    document.querySelectorAll('.like-btn').forEach(btn => {
      const photo = btn.closest('.photo');
      const key = photoKey(photo);
      db.ref('likes/' + key).get().then(snap => {
        const data = snap.val() || {};
        const liked = currentUser && data[currentUser.uid];
        btn.classList.toggle('liked', !!liked);
        btn.querySelector('.heart').textContent = liked ? '♥' : '♡';
      });
    });
  }

  function initLikes() {
    document.querySelectorAll('.photo:not(.edit-pair)').forEach(photo => {
      const key = photoKey(photo);
      const btn = document.createElement('button');
      btn.className = 'like-btn';
      btn.innerHTML = '<span class="heart">♡</span><span class="like-count"></span>';
      photo.appendChild(btn);

      db.ref('likes/' + key).on('value', snap => {
        const data = snap.val() || {};
        const count = Object.keys(data).length;
        btn.querySelector('.like-count').textContent = count > 0 ? count : '';
        const liked = currentUser && data[currentUser.uid];
        btn.classList.toggle('liked', !!liked);
        btn.querySelector('.heart').textContent = liked ? '♥' : '♡';
      });

      btn.addEventListener('click', async e => {
        e.stopPropagation();
        if (!currentUser) {
          auth.signInWithPopup(provider).catch(err => console.error(err));
          return;
        }
        const ref = db.ref('likes/' + key + '/' + currentUser.uid);
        const snap = await ref.get();
        snap.exists() ? await ref.remove() : await ref.set(true);
      });
    });
  }

  initLikes();

  // Afișează recenziile din Firebase
  function renderStars(rating) {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  // Recenzii ascunse de Viorel (rămân în Firebase, doar nu se afișează): Denis, Max.
  const HIDDEN_REVIEWS = new Set(['VhUllC2TB8PmzPzKeTHdXpkzcFF2', 'rCb1FDTycXO5edrm0xrv6JuQWM72']);

  function loadReviews() {
    db.ref('recenzii').on('value', snapshot => {
      const list = [];
      snapshot.forEach(child => {
        if (HIDDEN_REVIEWS.has(child.key)) return;
        list.push({ id: child.key, ...child.val() });
      });
      list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

      const reviewsList = document.getElementById('reviewsList');
      const ratingSummary = document.getElementById('ratingSummary');

      // Șterge recenziile dinamice anterioare
      reviewsList.querySelectorAll('.review-dynamic').forEach(el => el.remove());

      const reviewsEmpty = document.getElementById('reviewsEmpty');
      if (reviewsEmpty) reviewsEmpty.hidden = list.length > 0;
      ratingSummary.hidden = list.length === 0;

      // Calculează media
      if (list.length > 0) {
        const avg = list.reduce((s, r) => s + r.stele, 0) / list.length;
        document.getElementById('ratingAvg').textContent = avg.toFixed(1);
        document.getElementById('ratingStarsDisplay').textContent = renderStars(avg);
        document.getElementById('ratingCount').textContent =
          list.length + ' ' + (list.length === 1 ? tr('review1') : tr('reviewN'));
      }

      // Adaugă recenziile noi fără a interpreta conținut introdus de utilizatori ca HTML.
      list.forEach(r => {
        const card = document.createElement('article');
        card.className = 'review review-dynamic';
        const content = document.createElement('div');
        const stars = document.createElement('div');
        stars.className = 'review-stars-show';
        stars.textContent = renderStars(r.stele);
        const name = document.createElement('h4');
        name.textContent = r.nume;
        const comment = document.createElement('p');
        comment.textContent = `“${r.comentariu}”`;
        content.append(stars, name, comment);
        card.appendChild(content);
        reviewsList.appendChild(card);
      });
    });
  }

  loadReviews();

  // Stele recenzie
  const stars = document.querySelectorAll('.star');
  const starInput = document.getElementById('starInput');
  const starMsg = document.getElementById('starMsg');
  let selectedStar = 0;

  stars.forEach(star => {
    star.addEventListener('mouseover', () => {
      const val = +star.dataset.val;
      stars.forEach(s => s.classList.toggle('hover', +s.dataset.val <= val));
    });
    star.addEventListener('mouseout', () => {
      stars.forEach(s => s.classList.remove('hover'));
    });
    star.addEventListener('click', () => {
      selectedStar = +star.dataset.val;
      starInput.value = selectedStar;
      stars.forEach(s => s.classList.toggle('active', +s.dataset.val <= selectedStar));
      starMsg.textContent = tr('stars')[selectedStar];
    });
  });

  // Trimitere formular → Firebase
  const reviewForm = document.querySelector('.review-form');
  const formSuccess = document.getElementById('formSuccess');

  if (reviewForm) {
    reviewForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (selectedStar === 0) {
        starMsg.textContent = tr('star.err');
        starMsg.style.color = '#c0392b';
        return;
      }
      const nume = document.getElementById('numePers').value.trim();
      const comentariu = document.getElementById('comentariu').value.trim();
      const user = auth.currentUser;
      if (!user) { alert(tr('alert.signin')); return; }
      try {
        await db.ref('recenzii/' + user.uid).set({
          nume,
          comentariu,
          stele: selectedStar,
          timestamp: Date.now()
        });
        reviewFormEl.style.display = 'none';
        formSuccess.classList.add('visible');
      } catch (err) {
        console.error(err);
        alert(tr('alert.err'));
      }
    });
  }
  } catch (err) {
    console.error('Firebase a dat eroare:', err);
  }

});
