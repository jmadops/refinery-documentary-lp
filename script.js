// Reveal sections as they enter the viewport
(function () {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    const candidates = document.querySelectorAll(
        '.pillar-card, .qualify-card, .deliverable-card, .testimonial-card, .step-item, .video-card'
    );
    candidates.forEach((el) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        observer.observe(el);
    });

    const style = document.createElement('style');
    style.textContent = `
        .in-view {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
})();

// Sticky CTA: show after hero leaves viewport, hide when final CTA enters
(function () {
    const hero = document.getElementById('top');
    const finalCTA = document.getElementById('apply');
    const stickyCTA = document.querySelector('.sticky-cta');
    if (!stickyCTA) return;

    let pastHero = false;
    let inFinalCTA = false;

    const update = () => {
        if (pastHero && !inFinalCTA) {
            stickyCTA.classList.add('is-visible');
        } else {
            stickyCTA.classList.remove('is-visible');
        }
    };

    if (hero) {
        const heroObs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    pastHero = !entry.isIntersecting;
                    update();
                });
            },
            { threshold: 0, rootMargin: '-80px 0px 0px 0px' }
        );
        heroObs.observe(hero);
    }

    if (finalCTA) {
        const finalObs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    inFinalCTA = entry.isIntersecting;
                    update();
                });
            },
            { threshold: 0.2 }
        );
        finalObs.observe(finalCTA);
    }
})();
