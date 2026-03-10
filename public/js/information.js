$(document).ready(function () {
  $('.custom-scroll-bottom, .custom-scroll-margin').on(
    'click',
    function (event) {
      var target = $($(this).attr('href'));
      if (target.length) {
        event.preventDefault();
        $('html, body').animate({ scrollTop: target.offset().top }, 1000);
      }
    }
  );
  jQuery('.tabs .tab-links a').on('click', function (e) {
    var i = jQuery(this).attr('href');
    jQuery('.tabs ' + i)
      .show()
      .siblings()
      .hide(),
      jQuery(this)
        .parent('li')
        .addClass('active')
        .siblings()
        .removeClass('active'),
      e.preventDefault();
  });
  $('.item-one').slick({ slidesToShow: 1, slidesToScroll: 1 });
  $('.two-item').slick({
    dots: false,
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 767,
        settings: { slidesToShow: 1, slidesToScroll: 1, arrows: false },
      },
    ],
  });
  $('.fuhodetail-banners').slick({
    autoplay: false,
    arrows: false,
    dots: true,
    customPaging: function (slider, i) {
      var thumb = $(slider.$slides[i]).data('thumb');
      return '<a><img src="' + thumb + '"></a>';
    },
    responsive: [
      {
        breakpoint: 767,
        settings: {
          dots: true,
          arrows: false,
          infinite: false,
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
$('.more').click(function () {
  $('.m-textshow').toggleClass('active');
});
$(window).scroll(function () {
  $(window).width() > 767 &&
    ($(window).scrollTop() >= 650
      ? $('.becomdes-links, .interior-menu').addClass('becomdes-links-fixed')
      : $('.becomdes-links, .interior-menu').removeClass(
          'becomdes-links-fixed'
        ));
});
