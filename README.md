# Elementor + ACF Contact Links

Turn a single **ACF phone number field** into an automatic **WhatsApp**, **Call**, or **SMS** link on any Elementor widget — Button, Icon, Social Icon, or text link — with one small JavaScript snippet.

No PHP, no extra plugins. The number comes from your existing ACF field; a custom attribute decides what the link does.

## How it works

- The **number** is pulled from the widget's **Link** field, which you set with Elementor's dynamic **ACF Field** tag.
- The **type** (whatsapp / call / sms) is set with a **Custom Attribute** on the widget.
- The script reads both, cleans the number, and rewrites the link's `href` on page load.

It also strips the `http://` that Elementor automatically adds in front of dynamic link values, so `tel:` and `sms:` links come out clean.

## Setup

### 1. Point the Link field at your ACF number

Edit your Button / Icon / Social Icon widget → click the **dynamic** (database) icon on the **Link** field → choose **ACF Field** → select your phone number field.

### 2. Add the type as a Custom Attribute

In the same widget: **Advanced → Attributes → Custom Attributes**, enter one of:

```
data-contact|whatsapp
data-contact|call
data-contact|sms
```

(Key and value are separated by a pipe `|`. Change the value per element.)

### 3. Add the script once

Drop an **HTML** widget anywhere on the page (or template) and paste:

```html
<script>
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-contact]').forEach(function (el) {
    var a = el.tagName === 'A' ? el : (el.querySelector('a') || el.closest('a'));
    if (!a) return;
    var raw  = a.getAttribute('href') || '';
    var m    = raw.match(/\+?\d[\d\s\-()]*$/);
    var num  = m ? m[0].replace(/[\s\-()]/g, '') : '';
    var type = (el.getAttribute('data-contact') || '').toLowerCase();
    if (type === 'whatsapp')  a.href = 'https://wa.me/' + num.replace(/\D/g, '');
    else if (type === 'sms')  a.href = 'sms:' + num;
    else                      a.href = 'tel:' + num;
  });
});
</script>
```

Or enqueue [`contact-links.js`](contact-links.js) from your theme.

## Result

For an ACF value of `+447700900123` (a fictional example number):

| Custom attribute        | Final link                     |
|-------------------------|--------------------------------|
| `data-contact\|whatsapp` | `https://wa.me/447700900123`   |
| `data-contact\|call`     | `tel:+447700900123`            |
| `data-contact\|sms`      | `sms:+447700900123`            |

The `+` is kept for calls and SMS, and stripped for WhatsApp (which needs digits only).

## Notes

- **Store the number in full international format** (country code included). For WhatsApp, a local/leading-zero number won't resolve.
- The script scopes to each element, so it works when the widget is repeated in a loop or listing.
- Set the Link field to a real value (the ACF tag) so the element renders as a link before the script runs.

## License

MIT
