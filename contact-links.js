/**
 * Elementor + ACF contact links
 * ------------------------------------------------------------------
 * Turns a phone number (from an ACF field, output via Elementor's
 * dynamic Link tag) into a WhatsApp, call (tel:), or SMS link.
 *
 * The number comes from the widget's Link field (ACF dynamic tag).
 * The type comes from a Custom Attribute on the widget:
 *
 *     data-contact|whatsapp      (or "call", or "sms")
 *
 * Works with Button, Icon, Social Icon and text-link widgets, and
 * handles the "http://" prefix Elementor adds to dynamic link values.
 *
 * Usage: paste this file's contents into an Elementor HTML widget
 * inside <script>...</script>, or enqueue the file from your theme.
 */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-contact]').forEach(function (el) {
    // Find the actual <a> element (the attribute may sit on a wrapper).
    var a = el.tagName === 'A' ? el : (el.querySelector('a') || el.closest('a'));
    if (!a) return;

    var raw  = a.getAttribute('href') || '';
    // Grab only the phone portion, ignoring any http:// prefix Elementor adds.
    var m    = raw.match(/\+?\d[\d\s\-()]*$/);
    var num  = m ? m[0].replace(/[\s\-()]/g, '') : ''; // e.g. +447700900123
    var type = (el.getAttribute('data-contact') || '').toLowerCase();

    if (type === 'whatsapp') {
      // wa.me needs digits only, no "+".
      a.href = 'https://wa.me/' + num.replace(/\D/g, '');
    } else if (type === 'sms') {
      a.href = 'sms:' + num;
    } else {
      a.href = 'tel:' + num;
    }
  });
});
