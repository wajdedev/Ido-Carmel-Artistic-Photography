//
$(function () {
  var mobileQuery = window.matchMedia('(max-width: 768px)')
  var $sideNavWrap = $('.side-nav-wrap')

  // CUSTOMIZE: פרטי הקשר של הצלם (אימייל ומספר וואטסאפ בפורמט בינלאומי ללא +)
  var photographerEmail = 'studio@example.co.il'
  var photographerWhatsApp = '972500000000'

  // CUSTOMIZE: 10 תמונות מ-Unsplash + תיאור בן שורה אחת לכל תמונה.
  // כדי להוסיף עוד תמונות בעתיד — פשוט שכפל בלוק נוסף בתוך המערך הזה.
  var photos = [
    {
      url: 'https://images.unsplash.com/photo-1614204424926-196a80bf0be8?auto=format&fit=crop&w=1400&q=85',
      category: 'portraits',
      categoryLabel: 'פורטרטים ואנשים',
      caption:
        'אור טבעי של שעת בין ערביים — סדרת פורטרטים אישית במרכז תל אביב.',
    },
    {
      url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=85',
      category: 'architecture',
      categoryLabel: 'אדריכלות ועיצוב',
      caption: 'קווים נקיים, בטון חשוף וקרני שמש ראשונות בחלל מגורים מודרני.',
    },
    {
      url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85',
      category: 'nature',
      categoryLabel: 'טבע ונוף',
      caption: 'ערפל בוקר מעל עמק ירוק ונהר שקט בשעות הזריחה.',
    },
    {
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85',
      category: 'portraits',
      categoryLabel: 'פורטרטים ואנשים',
      caption: 'מבט ישיר ורך בצילומי תדמית וסטודיו באור מרוכך.',
    },
    {
      url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
      category: 'architecture',
      categoryLabel: 'אדריכלות ועיצוב',
      caption: 'גיאומטריה אורבנית והשתקפויות זכוכית בלב מתחם העסקים.',
    },
    {
      url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=85',
      category: 'nature',
      categoryLabel: 'טבע ונוף',
      caption: 'פסגות הרים מעל קו העננים רגע לפני שקיעת השמש.',
    },
    {
      url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=85',
      category: 'portraits',
      categoryLabel: 'פורטרטים ואנשים',
      caption: 'צילום אופנה אורבני ברחובות העיר העתיקה.',
    },
    {
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
      category: 'architecture',
      categoryLabel: 'אדריכלות ועיצוב',
      caption: 'חיבור הרמוני בין פנים לחוץ בבית פרטי בעיצוב מינימליסטי.',
    },
    {
      url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=85',
      category: 'nature',
      categoryLabel: 'טבע ונוף',
      caption: 'מי טורקיז צלולים לאורך מצוקי החוף בשעת אחר הצהריים.',
    },
    {
      url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1400&q=85',
      category: 'portraits',
      categoryLabel: 'פורטרטים ואנשים',
      caption: 'פורטרט עסקי למנכ״לים ויזמים באווירה טבעית ולא מאולצת.',
    },
  ]

  var filteredPhotos = photos.slice()
  var currentIndex = 0

  function padNumber(num) {
    return num < 10 ? '0' + num : String(num)
  }

  function renderPhoto(index) {
    if (!filteredPhotos.length) {
      return
    }

    currentIndex = (index + filteredPhotos.length) % filteredPhotos.length
    var item = filteredPhotos[currentIndex]
    var $img = $('#active-photo')

    $img.css('opacity', 0.25)
    setTimeout(function () {
      $img.attr('src', item.url).attr('alt', item.caption)
      $img.css('opacity', 1)
    }, 140)

    $('#photo-category').text(item.categoryLabel)
    $('#photo-caption').text(item.caption)
    $('#current-index').text(padNumber(currentIndex + 1))
    $('#total-count').text(padNumber(filteredPhotos.length))
  }

  // Chevron Left / Right Navigation Buttons
  $('#next-photo').on('click', function () {
    renderPhoto(currentIndex + 1)
  })

  $('#prev-photo').on('click', function () {
    renderPhoto(currentIndex - 1)
  })

  // Keyboard Arrow Navigation (Left = Next in RTL, Right = Previous in RTL)
  $(document).on('keydown', function (e) {
    if ($('.drawer-overlay.open').length) {
      if (e.key === 'Escape') {
        $('.drawer-overlay').removeClass('open').attr('aria-hidden', 'true')
      }
      return
    }

    if (e.key === 'ArrowLeft') {
      renderPhoto(currentIndex + 1)
    } else if (e.key === 'ArrowRight') {
      renderPhoto(currentIndex - 1)
    }
  })

  // Side Menu Category Filter & Drawer Triggers
  $('.side-menu a, .brand-logo').on('click', function (e) {
    e.preventDefault()

    var filter = $(this).data('filter')
    var panelId = $(this).data('panel')

    if (mobileQuery.matches && $sideNavWrap.is(':visible')) {
      $sideNavWrap.slideUp(220)
    }

    if (panelId) {
      $('.drawer-overlay').removeClass('open').attr('aria-hidden', 'true')
      $('#' + panelId)
        .addClass('open')
        .attr('aria-hidden', 'false')
      return
    }

    if (filter) {
      $('.drawer-overlay').removeClass('open').attr('aria-hidden', 'true')
      $('.side-menu a').removeClass('active')
      $('.side-menu a[data-filter="' + filter + '"]').addClass('active')

      if (filter === 'all') {
        filteredPhotos = photos.slice()
      } else {
        filteredPhotos = $.grep(photos, function (photo) {
          return photo.category === filter
        })
      }

      renderPhoto(0)
    }
  })

  // Close Overlay Drawers
  $('.drawer-close').on('click', function () {
    $(this)
      .closest('.drawer-overlay')
      .removeClass('open')
      .attr('aria-hidden', 'true')
  })

  $('.drawer-overlay').on('click', function (e) {
    if ($(e.target).hasClass('drawer-overlay')) {
      $(this).removeClass('open').attr('aria-hidden', 'true')
    }
  })

  $('.open-contact-trigger').on('click', function () {
    $('.drawer-overlay').removeClass('open').attr('aria-hidden', 'true')
    $('#contact-panel').addClass('open').attr('aria-hidden', 'false')
  })

  // Mobile Menu Toggle
  $('#openup').on('click', function (e) {
    e.preventDefault()
    $sideNavWrap.slideToggle(250)
  })

  $(window).on('resize', function () {
    if (!mobileQuery.matches) {
      $sideNavWrap.removeAttr('style')
    }
  })

  // WhatsApp Quick Buttons
  $('#whatsapp-quick, #whatsapp-form-btn').on('click', function (e) {
    e.preventDefault()
    var text = encodeURIComponent(
      'שלום עידו, ראיתי את הגלריה שלך ואשמח לברר פרטים על צילומים.'
    )
    window.open(
      'https://wa.me/' + photographerWhatsApp + '?text=' + text,
      '_blank',
      'noopener'
    )
  })

  // Contact Form Validation & mailto Handler
  $('#photo-contact-form').on('submit', function (e) {
    e.preventDefault()

    var $status = $('#form-status')
    var name = $('#client-name').val().trim()
    var phone = $('#client-phone').val().trim()
    var shootType = $('#client-shoot-type').val()
    var notes = $('#client-notes').val().trim()

    $status.removeClass('error')

    if (name.length < 2) {
      $status.addClass('error').text('נא להזין שם מלא.')
      $('#client-name').focus()
      return
    }

    if (phone.replace(/\D/g, '').length < 9) {
      $status.addClass('error').text('נא להזין מספר טלפון תקין.')
      $('#client-phone').focus()
      return
    }

    if (!shootType) {
      $status.addClass('error').text('נא לבחור סוג צילום.')
      $('#client-shoot-type').focus()
      return
    }

    var subject = encodeURIComponent('פנייה לצילומים מאת ' + name)
    var body = encodeURIComponent(
      'שם מלא: ' +
        name +
        '\n' +
        'טלפון נייד: ' +
        phone +
        '\n' +
        'סוג צילום: ' +
        shootType +
        '\n' +
        'הערות נוספות: ' +
        (notes || 'ללא הערות')
    )

    $status.text('פותח את תוכנת המייל שלך לשליחת הפנייה...')
    window.location.href =
      'mailto:' + photographerEmail + '?subject=' + subject + '&body=' + body
  })

  // Initialize first photo on page load
  renderPhoto(0)
})
