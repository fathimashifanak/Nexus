

document.addEventListener('DOMContentLoaded', function () {

  const advantageSwiper = new Swiper('.advantages-slider', {
    slidesPerView: 1,
    effect: 'fade',
    speed: 800,
    autoHeight: false,
    loop: true, // 🔴 IMPORTANT

    autoplay: {
      delay: 4000, 
      disableOnInteraction: false, 
    },
  });

  document.querySelectorAll('.card').forEach((card, index) => {
    card.addEventListener('click', () => {
      advantageSwiper.slideToLoop(index); 
    });
  });

});
