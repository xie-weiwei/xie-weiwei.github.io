/* Small enhancements. All biography and publication content lives in index.html. */
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#main-nav');
  menuButton.hidden = false;

  function closeMenu() {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }

  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(expanded));
    navigation.classList.toggle('is-open', expanded);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });

  const publications = Array.from(document.querySelectorAll('.publication'));
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const search = document.querySelector('#publication-search');
  const count = document.querySelector('#results-count');
  const empty = document.querySelector('#empty-state');
  const showAll = document.querySelector('.show-all');
  const controls = document.querySelector('.publication-controls');
  const searchableText = new Map(publications.map(publication => [publication, normalize(publication.textContent)]));
  let activeFilter = 'selected';

  function normalize(value) {
    return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function updatePublications() {
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    let visible = 0;
    publications.forEach(publication => {
      const matchesArea = activeFilter === 'all' ||
        (activeFilter === 'selected' ? publication.dataset.selected === 'true' : publication.dataset.category === activeFilter);
      const matchesSearch = terms.every(term => searchableText.get(publication).includes(term));
      const matches = matchesArea && matchesSearch;
      publication.hidden = !matches;
      if (matches) visible += 1;
    });
    filters.forEach(button => {
      const active = button.dataset.filter === activeFilter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    count.textContent = `${visible} of ${publications.length} publications`;
    empty.hidden = visible !== 0;
    showAll.hidden = activeFilter === 'all' && !search.value.trim();
  }

  function setFilter(filter, clearSearch = false) {
    activeFilter = filter;
    if (clearSearch) search.value = '';
    updatePublications();
  }

  filters.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  search.addEventListener('input', updatePublications);
  document.querySelector('#reset-search').addEventListener('click', () => {
    setFilter('all', true);
    search.focus();
  });
  showAll.addEventListener('click', () => {
    setFilter('all', true);
    filters.find(button => button.dataset.filter === 'all').focus();
    document.querySelector('#publications').scrollIntoView({ block: 'start' });
  });
  document.querySelectorAll('[data-topic-link]').forEach(link => {
    link.addEventListener('click', () => setFilter(link.dataset.topicLink, true));
  });
  controls.hidden = false;
  updatePublications();

  // Keep the desktop menu compact; the mobile toggle is shown only at its breakpoint.
  const mobileLayout = window.matchMedia('(max-width: 720px)');
  function updateMenuLayout() {
    menuButton.hidden = !mobileLayout.matches;
    closeMenu();
  }
  updateMenuLayout();
  mobileLayout.addEventListener('change', updateMenuLayout);

  if ('IntersectionObserver' in window) {
    const links = Array.from(navigation.querySelectorAll('a[href^="#"]'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-12% 0px -65% 0px', threshold: 0 });
    links.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (section) observer.observe(section);
    });
    observer.observe(document.querySelector('#top'));
  }
  document.querySelector('#copyright-year').textContent = String(new Date().getFullYear());
})();
