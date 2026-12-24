(function () {
	var header = document.querySelector('.header');
	var burger = document.querySelector('.header__burger');
	var nav = document.querySelector('.header__nav');
	var links = nav.querySelectorAll('.header__link');

	// header background after scroll
	function onScroll() {
		header.classList.toggle('is-scrolled', window.scrollY > 20);
	}
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	// mobile menu
	burger.addEventListener('click', function () {
		var open = nav.classList.toggle('is-open');
		burger.setAttribute('aria-expanded', open);
	});
	function closeMenu() {
		nav.classList.remove('is-open');
		burger.setAttribute('aria-expanded', 'false');
	}
	links.forEach(function (a) { a.addEventListener('click', closeMenu); });
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && nav.classList.contains('is-open')) {
			closeMenu();
			burger.focus();
		}
	});

	// reveal on scroll + active nav link
	if ('IntersectionObserver' in window) {
		var revealIO = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (e.isIntersecting) {
					e.target.classList.add('is-visible');
					revealIO.unobserve(e.target);
				}
			});
		}, { threshold: 0.12 });
		document.querySelectorAll('.reveal').forEach(function (el) { revealIO.observe(el); });

		var sectionIO = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (!e.isIntersecting) return;
				links.forEach(function (a) {
					a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id);
				});
			});
		}, { rootMargin: '-45% 0px -50% 0px' });
		document.querySelectorAll('main section[id], footer[id]').forEach(function (s) { sectionIO.observe(s); });
	} else {
		document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
	}
})();
