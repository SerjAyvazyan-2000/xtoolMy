let mastSwiper = new Swiper(".genuine-praise-swiper", {
    slidesPerView: 3,
    spaceBetween: 24,
    breakpoints: {

        '1020': {
            slidesPerView: 3,
            slidesPerGroup: 1,
            spaceBetween: 20,
        },
        '767': {
            slidesPerView: 2,
            slidesPerGroup: 1,
            spaceBetween: 20,
        },
        '320': {
            slidesPerView: 1,
            slidesPerGroup: 1,
            spaceBetween: 20,
        },
    },
    pagination: {
        el: ".mast-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".mast-button-next",
        prevEl: ".mast-button-prev",
    },
});


const tabsSwiper = document.querySelectorAll('.genuine-praise-tab');
const slidesTabs = document.querySelectorAll('.swiper-slide');

function showTab(id) {
    tabsSwiper.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.id === id);
    });

    slidesTabs.forEach(slide => {
        slide.style.display = (slide.dataset.id === id) ? 'block' : 'none';
    });
}

showTab('honestTab');
tabsSwiper.forEach(tab => {
    tab.addEventListener('click', () => {
        showTab(tab.dataset.id);
    });
});


// const names = document.querySelectorAll('.powerful-name');
// if (names) {
//     window.addEventListener('scroll', () => {
//         const scrollTop = window.scrollY;
//         const windowHeight = window.innerHeight;
//
//         names.forEach((el, i) => {
//             const min = i * windowHeight;
//             const max = (i + 1) * windowHeight;
//
//             if (scrollTop >= min && scrollTop < max) {
//                 el.classList.add('active');
//             } else {
//                 el.classList.remove('active');
//             }
//         });
//     });
//
// }




const aboutSection = document.querySelector('.about-section');
const picture = document.querySelector('.about-picture picture');
if (aboutSection && picture) {
    picture.style.transform = 'scale(2)';

    window.addEventListener('scroll', () => {
        const rect = aboutSection.getBoundingClientRect();

        const start = window.innerHeight / 2;
        const sectionMid = rect.top + rect.height / 2;

        const distance = sectionMid - start;

        const progress = Math.min(Math.max(0, 1 - distance / (rect.height / 2)), 1);

        const scale = 2 - progress;
        picture.style.transform = `scale(${scale})`;
    });
}


const img = document.querySelector('.one-click-img');
const texts = document.querySelectorAll('.animation-bottom-text');
const section = document.querySelector('.one-click-section');


const frames = [
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00001.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00002.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00003.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00004.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00005.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00006.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00007.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00008.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00009.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00010.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00011.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00012.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00013.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00014.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00015.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00015.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00018.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00019.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00020.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00021.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00022.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00023.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00024.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00025.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00026.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00027.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00028.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00029.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00030.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00031.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00032.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00033.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00034.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00035.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00036.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00037.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00038.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00039.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00040.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00041.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00043.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00044.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00045.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00046.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00048.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00049.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00051.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00053.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00054.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00055.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00056.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00057.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00058.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00059.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00060.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00061.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00062.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00064.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00065.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00066.jpg?v=1743047610",
    "https://cdn.shopify.com/s/files/1/0809/1084/4198/files/1_00067.jpg?v=1743047610",
    ""


];

if (section && img && texts.length) {
    // изначально показываем первый кадр + первый текст
    img.src = frames[0];
    texts[0].classList.add('active');

    window.addEventListener('scroll', () => {
        const rect = section.getBoundingClientRect();
        const midScreen = window.innerHeight / 2;

        if (rect.top > midScreen) {
            img.src = frames[0];
            texts.forEach((el, i) => el.classList.toggle('active', i === 0));
            return;

        }

        if (rect.bottom < midScreen) {
            img.src = frames[frames.length - 1];
            texts.forEach((el, i) => el.classList.toggle('active', i === texts.length - 1));
            return img.src = frames[0];
        }

        const sectionHeight = rect.height;
        const scrolled = midScreen - rect.top;
        const progress = Math.min(Math.max(scrolled / sectionHeight, 0), 1);

        const frameIndex = Math.floor(progress * (frames.length - 1));
        img.src = frames[frameIndex];

        const textIndex = Math.floor(progress * texts.length);
        texts.forEach((el, i) => el.classList.toggle('active', i === textIndex));
    });
}


document.querySelectorAll('.maintenance-section').forEach(section => {
    const video = section.querySelector('.maintenance-video');
    const text = section.querySelector('.maintenance-cnt-title');

    if (video && text) {
        video.style.transform = 'scale(0.5)';
        video.style.opacity = '0.3';

        window.addEventListener('scroll', () => {
            const rect = section.getBoundingClientRect();
            const start = window.innerHeight / 2;
            const sectionMid = rect.top + rect.height / 6;
            const distance = sectionMid - start;

            const progress = Math.min(Math.max(0, 1 - distance / (rect.height / 2)), 1);

            const scale = 0.5 + progress;
            video.style.transform = `scale(${scale})`;

            const opacity = 0.3 + (progress * 0.7);
            video.style.opacity = opacity.toString();

            const fullyVisible = rect.bottom <= window.innerHeight + 250;

            if (fullyVisible) {
                text.classList.add('active');
            } else {
                text.classList.remove('active');
            }
        });
    }
});


const industrySection = document.querySelector('.industry-section');
const columnTop = document.querySelector('.industry-column-top');

if (window.innerWidth > 768) {
    if (industrySection && columnTop) {
        window.addEventListener('scroll', () => {
            const rect = industrySection.getBoundingClientRect();
            const midScreen = window.innerHeight / 2;

            if (rect.top > midScreen) {
                columnTop.style.marginTop = "0px";
                return;
            }

            if (rect.bottom < midScreen) {
                columnTop.style.marginTop = "-160px";
                return;
            }

            const sectionHeight = rect.height;
            const scrolled = midScreen - rect.top;
            const progress = Math.min(Math.max(scrolled / sectionHeight, 0), 1);

            const margin = 0 - (progress * 160);
            columnTop.style.marginTop = `${margin}px`;
        });
    }
}


document.querySelectorAll('.aspect-cnt').forEach(aspectCnt => {
    const wrapper = aspectCnt.parentElement; // общий контейнер
    const items = wrapper.querySelectorAll('.block-categories-item');
    const images = wrapper.querySelectorAll('.aspect-img-item');

    function showById(id) {
        items.forEach(el => el.classList.toggle('active', el.dataset.id === id));
        images.forEach(img => {
            img.style.display = (img.dataset.id === id) ? 'flex' : 'none';
        });
    }


    showById("1");

    items.forEach(item => {
        item.addEventListener('click', e => {
            e.preventDefault();
            showById(item.dataset.id);
        });
    });
});


document.querySelectorAll('.unlock-body').forEach(item => {
    const wrapper = item.parentElement;
    const items = wrapper.querySelectorAll('.block-categories-item');
    const images = wrapper.querySelectorAll('.unlock-cnt');

    function showById2(id) {
        items.forEach(el => el.classList.toggle('active', el.dataset.id === id));
        images.forEach(img => {
            img.style.display = (img.dataset.id === id) ? 'flex' : 'none';
        });
    }


    showById2("1");

    items.forEach(item => {
        item.addEventListener('click', e => {
            e.preventDefault();
            showById2(item.dataset.id);
        });
    });
});


const slides = document.querySelectorAll('.open-video-iframe');
const modal = document.querySelector('.iframe-modal');
const iframe = modal.querySelector('iframe');
const closeBtn = modal.querySelector('.iframe-modal-close');


if (slides.length && modal && iframe) {
    slides.forEach(slide => {
        const iframeUrl = slide.dataset.iframe;

        if (iframeUrl) {
            slide.addEventListener('click', () => {
                iframe.src = iframeUrl;
                modal.classList.add('active');
            });
        }
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        iframe.src = '';
    });

    modal.addEventListener('click', e => {
        if (e.target === modal) {
            modal.classList.remove('active');
            iframe.src = '';
        }
    });
}


$(function () {
    let Accordion = function (el, multiple) {
        this.el = el || {};
        this.multiple = multiple || false;
        let links = this.el.find('.link');
        links.on('click', {el: this.el, multiple: this.multiple}, this.dropdown)
    };

    Accordion.prototype.dropdown = function (e) {
        let $el = e.data.el;
        $this = $(this),
            $next = $this.next();
        $next.slideToggle();
        if (!e.data.multiple) {

            $el.find('.submenu').not($next).slideUp();
        }
        if (!$this.hasClass('open')) {
            $('.link').each(function () {
                $(this).removeClass('open')
            })
            $this.addClass('open')
        } else {
            $this.removeClass('open')
        }
    }
    let accordion = new Accordion($('#accordion'), false);
});


const sidebar = document.querySelector('.page-sidebar-fixed');
const links = document.querySelectorAll('.page-sidebar-list li a');
const sections = document.querySelectorAll('section[id]');
const startSection = document.getElementById('allDesigns');
const endSection = document.getElementById('endScroll');

if (sidebar && startSection && endSection) {
    window.addEventListener('scroll', () => {
        const startRect = startSection.getBoundingClientRect();
        const endRect = endSection.getBoundingClientRect();

        const inRange =
            startRect.top <= window.innerHeight &&
            endRect.top > 0;

        if (inRange) {
            sidebar.classList.add('active');
        } else {
            sidebar.classList.remove('active');
        }
    });
}


window.addEventListener('scroll', () => {
    let currentId = '';

    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentId = section.id;
        }
    });

    links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
});



const observerSidebar = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.target.id === 'allDesigns' && entry.isIntersecting) {
            sidebar.classList.add('active');
        }
        if (entry.target.id === 'endScroll' && entry.isIntersecting) {
            sidebar.classList.remove('active');
        }
    });
}, {
    root: null,
    threshold: 0.3
});

const firstSection = document.getElementById('allDesigns');
const lastSection = document.getElementById('endScroll');
if (firstSection) observerSidebar.observe(firstSection);
if (lastSection) observerSidebar.observe(lastSection);



const modalVideo = document.querySelector('.video-modal');
const closeBtnVideo = document.querySelector('.video-modal-close');
const openVideoModal = document.querySelectorAll('.open-video-modal');


if (modalVideo) {
    openVideoModal.forEach(item => {
        item.addEventListener('click', () => {
            modalVideo.classList.add('active');
        });
    });

    closeBtnVideo.addEventListener('click', () => {
        modalVideo.classList.remove('active');

    });

    modalVideo.addEventListener('click', e => {
        if (e.target === modalVideo) {
            modalVideo.classList.remove('active');

        }
    });
}



const catalogItems = document.querySelectorAll('.types-catalog-item');
if(catalogItems){
    catalogItems.forEach(item => {
        item.addEventListener('click', () => {
            catalogItems.forEach(el => {
                el.querySelector('.types-catalog-img').classList.remove('active');
            });

            item.querySelector('.types-catalog-img').classList.add('active');
        });
    });
}




const catalogDesignItems = document.querySelectorAll('.design-catalog-item');
if(catalogDesignItems){
    catalogDesignItems.forEach(item => {
        item.addEventListener('click', () => {
            catalogDesignItems.forEach(el => {
                el.querySelector('.design-catalog-img').classList.remove('active');
            });

            item.querySelector('.design-catalog-img').classList.add('active');
        });
    });
}











gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.matchMedia({

    "(min-width: 1024px)": function() {

        gsap.to(".diverse-uses-img", {
            x: 10,
            ease: "none",
            scrollTrigger: {
                trigger: ".diverse-uses-section",
                start: "top top",
                end: "+=1000",
                scrub: true,
                pin: true,
            }
        });

        gsap.fromTo(".diverse-uses-descr",
            { x: 100, opacity: 0 },
            { x: 0, opacity: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: ".diverse-uses-section",
                    start: "top top",
                    end: "+=1000",
                    scrub: true,
                    pin: false,
                }
            }
        );

    }


});





const itemsPowerful = gsap.utils.toArray('.powerful-name');
const sectionPowerful = document.querySelector('.powerful-laser');

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: sectionPowerful,
        start: 'top top',
        end: () => '+=' + (itemsPowerful.length * window.innerHeight),
        scrub: true,
        anticipatePin: 1,
        duration: 0.25,
        ease: 'power1.inOut'

    }
});


itemsPowerful.forEach((el, i) => {
    const enterAt = i * 2;
    tl
        .fromTo(el,
            { yPercent: 100, autoAlpha: 0 ,opacity: 0 },
            { yPercent: 0, opacity: 1, autoAlpha: 1, duration: 1, ease: 'power2.out' },
            enterAt
        )
        .to(el,
            { yPercent: -100, opacity: 1 ,autoAlpha: 0, duration: 1, ease: 'power2.in' },
            enterAt + 1
        );
});









window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});