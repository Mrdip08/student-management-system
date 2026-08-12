
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================================
// LOADER
// ============================================================

window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hide');
    }, 500);
});


// ============================================================
// NAVBAR SOLID ON SCROLL
// ============================================================

const nav = document.getElementById('mainNav');

window.addEventListener('scroll', () => {
    nav.classList.toggle('solid', window.scrollY > 60);
    document.getElementById('backTop').classList.toggle('show', window.scrollY > 500);
});


// ============================================================
// MOBILE MENU
// ============================================================

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});


// ============================================================
// NOTIFICATION BAR DISMISS
// ============================================================

document.getElementById('notifyClose').addEventListener('click', function () {
    document.getElementById('notifyBar').style.display = 'none';
});


// ============================================================
// DARK MODE TOGGLE
// ============================================================

const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

themeToggle.addEventListener('click', () => {

    const html = document.documentElement;

    const isDark = html.getAttribute('data-theme') === 'dark';

    html.setAttribute(
        'data-theme',
        isDark ? 'light' : 'dark'
    );

    themeIcon.className = isDark
        ? 'bi bi-moon-stars'
        : 'bi bi-sun';
});


// ============================================================
// BACK TO TOP
// ============================================================

document.getElementById('backTop').addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


// ============================================================
// CHAT BUTTON
// ============================================================

document.getElementById('chatFab').addEventListener('click', () => {

    window.location.href = '#contact';

});


// ============================================================
// SEARCH OVERLAY
// ============================================================

const searchOverlay = document.getElementById('searchOverlay');

document.getElementById('searchOpen').addEventListener('click', () => {

    searchOverlay.classList.add('show');

    setTimeout(() => {
        document.getElementById('searchInput').focus();
    }, 300);

});

document.getElementById('searchClose').addEventListener('click', () => {

    searchOverlay.classList.remove('show');

});


// ============================================================
// RIPPLE EFFECT
// ============================================================

document.querySelectorAll('.rippler').forEach(btn => {

    btn.addEventListener('click', function (e) {

        const rect = this.getBoundingClientRect();

        const ripple = document.createElement('span');

        ripple.className = 'ripple';

        ripple.style.left =
            (e.clientX - rect.left) + 'px';

        ripple.style.top =
            (e.clientY - rect.top) + 'px';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 650);

    });

});


// ============================================================
// SCROLL REVEAL
// ============================================================

const revealEls = document.querySelectorAll('.reveal');

const io = new IntersectionObserver((entries) => {

    entries.forEach(e => {

        if (e.isIntersecting) {

            e.target.classList.add('in');

            io.unobserve(e.target);

        }

    });

}, {
    threshold: 0.15
});

revealEls.forEach(el => {
    io.observe(el);
});


// ============================================================
// ANIMATED COUNTERS
// ============================================================

const counters = document.querySelectorAll('.count');

const counterIO = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const el = entry.target;

            const target = +el.dataset.target;

            let cur = 0;

            const step =
                Math.max(1, Math.ceil(target / 60));

            const tick = () => {

                cur += step;

                if (cur >= target) {

                    el.textContent = target;

                    return;
                }

                el.textContent = cur;

                requestAnimationFrame(tick);
            };

            tick();

            counterIO.unobserve(el);
        }

    });

}, {
    threshold: 0.5
});

counters.forEach(c => {
    counterIO.observe(c);
});


// ============================================================
// GALLERY FILTER
// ============================================================

document.querySelectorAll('.gal-filter-btn').forEach(btn => {

    btn.addEventListener('click', function () {

        document
            .querySelectorAll('.gal-filter-btn')
            .forEach(b => b.classList.remove('active'));

        this.classList.add('active');

        const filter = this.dataset.filter;

        document
            .querySelectorAll('.gal-item')
            .forEach(item => {

                item.classList.toggle(
                    'hide',
                    filter !== 'all' &&
                    item.dataset.cat !== filter
                );

            });

    });

});


// ============================================================
// LIGHTBOX
// ============================================================

const lightbox = document.getElementById('lightbox');

const lightboxImg =
    document.getElementById('lightboxImg');

document.querySelectorAll('.gal-item[data-full]')
    .forEach(item => {

        item.addEventListener('click', () => {

            lightboxImg.src =
                item.dataset.full;

            lightbox.classList.add('show');

        });

    });

document.getElementById('lightboxClose')
    .addEventListener('click', () => {

        lightbox.classList.remove('show');

    });

lightbox.addEventListener('click', (e) => {

    if (e.target === lightbox) {

        lightbox.classList.remove('show');

    }

});


// ============================================================
// TESTIMONIAL CAROUSEL
// ============================================================

const track = document.getElementById('testiTrack');

const cards = track.children.length;

let idx = 0;

function cardWidth() {

    return track.children[0].offsetWidth + 24;

}

function updateTrack() {

    const visible =
        window.innerWidth < 768
            ? 1
            : window.innerWidth < 1200
                ? 2
                : 3;

    const maxIdx =
        Math.max(0, cards - visible);

    idx = Math.min(idx, maxIdx);

    track.style.transform =
        `translateX(-${idx * cardWidth()}px)`;

}

document.getElementById('testiNext')
    .addEventListener('click', () => {

        const visible =
            window.innerWidth < 768
                ? 1
                : window.innerWidth < 1200
                    ? 2
                    : 3;

        const maxIdx =
            Math.max(0, cards - visible);

        idx =
            idx >= maxIdx
                ? 0
                : idx + 1;

        updateTrack();

    });

document.getElementById('testiPrev')
    .addEventListener('click', () => {

        const visible =
            window.innerWidth < 768
                ? 1
                : window.innerWidth < 1200
                    ? 2
                    : 3;

        const maxIdx =
            Math.max(0, cards - visible);

        idx =
            idx <= 0
                ? maxIdx
                : idx - 1;

        updateTrack();

    });

window.addEventListener('resize', updateTrack);

let autoSlide = setInterval(() => {

    document.getElementById('testiNext').click();

}, 5000);


// ============================================================
// PAUSE TESTIMONIAL AUTOPLAY ON HOVER
// ============================================================

track.addEventListener('mouseenter', () => {

    clearInterval(autoSlide);

});

track.addEventListener('mouseleave', () => {

    autoSlide = setInterval(() => {

        document.getElementById('testiNext').click();

    }, 5000);

});


// ============================================================
// STUDENT FORM - SEND DATA TO SPRING BOOT
// ============================================================

const studentForm =
    document.getElementById('studentForm');

if (studentForm) {

    studentForm.addEventListener('submit', async function (event) {

        event.preventDefault();

        const student = {

            name:
                document.getElementById('name').value,

            classNo:
                Number(
                    document.getElementById('classNo').value
                ),

            phoneNo:
                document.getElementById('phoneNo').value,

            releasDate:
                document.getElementById('releasDate').value,

            gender:
                document.getElementById('gender').value

        };

        console.log(
            'Sending student:',
            student
        );

        try {

            const response = await fetch(
                'https://eight-crews-shave.loca.lt',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body:
                        JSON.stringify(student)
                }
            );

            if (response.ok) {

                alert(
                    'Student saved successfully!'
                );

                studentForm.reset();

            } else {

                console.error(
                    'Server returned status:',
                    response.status
                );

                alert(
                    'Failed to save student.'
                );

            }

        } catch (error) {

            console.error(
                'Connection error:',
                error
            );

            alert(
                'Could not connect to Spring Boot.'
            );

        }

    });

}

