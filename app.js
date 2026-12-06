const swiper = new Swiper(".styleSwiper", {

    loop: true,

    speed: 700,

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    navigation: {
        nextEl: ".style-next",
        prevEl: ".style-prev",
    },

    breakpoints: {

        0: {
            slidesPerView: 1.2,
            spaceBetween: 16,
        },

        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },

        1024: {
            slidesPerView: 3,
            spaceBetween: 24,
        },

        1280: {
            slidesPerView: 4,
            spaceBetween: 24,
        }

    }

});


