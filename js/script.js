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
	links.forEach(function (a) {
		a.addEventListener('click', function () {
			nav.classList.remove('is-open');
			burger.setAttribute('aria-expanded', 'false');
		});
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
