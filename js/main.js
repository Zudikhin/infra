$(document).ready(function() {
  "use strict";

  // отключение масштабирования
//   document.addEventListener('wheel', function(e) {
//       if (e.ctrlKey) {
//           e.preventDefault();
//       }
//   }, { passive: false });

//   document.addEventListener('keydown', function(e) {
//       if (e.ctrlKey && (
//           e.key === '+' ||
//           e.key === '-' ||
//           e.key === '=' ||
//           e.key === '0'
//       )) {
//           e.preventDefault();
//       }
//   });

  $(".header_top_mobile_burger").click(function() {
    $(".dropdown").addClass("active");
  });

  $(".dropdown_top_close").click(function() {
    $(".dropdown").removeClass("active");
  });

  const $slider = $('.main_slider');
  const $navItems = $('.main_nav_list_item');

  let duration = 4000; // время слайда
  let progressTimer;
  let autoplayTimer;

  function resetProgress() {
    clearTimeout(progressTimer);
    clearTimeout(autoplayTimer);

    $('.main_nav_list_item_progress_bar').css({
      width: '0%',
      transition: 'none'
    });
  }

  function startProgress(index) {
    let $bar = $navItems.eq(index).find('.main_nav_list_item_progress_bar');

    // запускаем анимацию после reset
    setTimeout(() => {
      $bar.css({
        width: '100%',
        transition: `width ${duration}ms linear`
      });
    }, 50);

    // автопереключение
    autoplayTimer = setTimeout(() => {
      $slider.slick('slickNext');
    }, duration);
  }

  // INIT SLICK
  $slider.on('init', function (event, slick) {
    $navItems.removeClass('active');
    $navItems.eq(0).addClass('active');

    startProgress(0);
  });

  $slider.slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    fade: true,
    autoplay: false,
    arrows: false,
    pauseOnHover: false,
    pauseOnFocus: false
  });

  // смена слайда
  $slider.on('beforeChange', function (event, slick, currentSlide, nextSlide) {
    resetProgress();

    $navItems.removeClass('active');
    $navItems.eq(nextSlide).addClass('active');
  });

  $slider.on('afterChange', function (event, slick, currentSlide) {
    startProgress(currentSlide);
  });

  // клик по кастомным dots
  $navItems.on('click', function () {
    let index = $(this).index();
    $slider.slick('slickGoTo', index);
  });

  $('.support ul li').on('click', function () {
    const target = $(this).data('target');
    $('.support ul li').removeClass('active');
    $(this).addClass('active');
    $('.support_item').removeClass('active');
    $('#' + target).addClass('active');
  });

  $('.cost_top_btns_item').on('click', function () {
    const target = $(this).data('target');
    $('.cost_top_btns_item').removeClass('active');
    $(this).addClass('active');
    $('.cost_item').removeClass('active');
    $('#' + target).addClass('active');
  });

  $('.partners_slider_wrap').slick({
      slidesToShow: 5,
      slidesToScroll: 1,
      dots: true,
      autoplay: true,
      autoplaySpeed: 2000,
      prevArrow: $('.partners_slider_prev'),
      nextArrow: $('.partners_slider_next'),
      responsive: [
          {
          breakpoint: 1200,
              settings: {
                  slidesToShow: 4
              }
          },
          {
          breakpoint: 1024,
              settings: {
                  slidesToShow: 3
              }
          },
          {
          breakpoint: 767,
              settings: {
                  slidesToShow: 2
              }
          },
          {
          breakpoint: 575,
              settings: {
                  slidesToShow: 1
              }
          }
      ]
  });

  $(".faq_wrap_item_head").click(function() {
    $(this).closest(".faq_wrap_item").toggleClass("active");
    $(this).closest(".faq_wrap_item").find(".faq_wrap_item_body").slideToggle();
  });

  const labels = [1, 5, 10, 15, 25, 50];

  $(".range-block").each(function () {
    const $block = $(this);
    const $slider = $block.find(".slider, #slider");
    const $input = $block.find("input");
    const $labels = $block.find(".labels");
    const $minus = $block.find(".minus");
    const $plus = $block.find(".plus");

    // --- ИНИЦИАЛИЗАЦИЯ СЛАЙДЕРА ---
    $slider.slider({
      min: 1,
      max: 50,
      step: 1,
      value: 1,
      range: "min",

      slide: function (event, ui) {
        $input.val(ui.value);
      },

      change: function (event, ui) {
        $input.val(ui.value);
      }
    });

    $input.val(1);

    // --- LABELS ---
    labels.forEach(val => {
      const percent = ((val - 1) / (50 - 1)) * 100;

      $labels.append(
        `<span style="left:${percent}%">${val}</span>`
      );
    });

    // --- INPUT → SLIDER ---
    $input.on("input", function () {
      let val = parseInt($(this).val()) || 1;

      if (val < 1) val = 1;
      if (val > 100) val = 100;

      $slider.slider("value", val);
    });

    // --- MINUS ---
    $minus.on("click", function () {
      let current = $slider.slider("value");
      if (current > 1) {
        $slider.slider("value", current - 1);
      }
    });

    // --- PLUS ---
    $plus.on("click", function () {
      let current = $slider.slider("value");
      if (current < 100) {
        $slider.slider("value", current + 1);
      }
    });

  });

});
