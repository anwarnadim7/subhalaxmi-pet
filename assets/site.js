/* Subhalaxmi Pet demo interactions.
   Enquiry basket is stored only in the visitor's browser (localStorage).
   There is NO form backend: submission composes a WhatsApp or email
   message for the visitor to send. It never claims the enquiry was
   submitted by the website. Backend integration is pending. */
(function () {
  'use strict';

  var STORAGE_KEY = 'subhalaxmi-pet-enquiry-basket-v1';
  var WHATSAPP_NUMBER = '919338092239';
  var ENQUIRY_EMAIL = 'subhalaxmi_pet@yahoo.com';

  function productBySlug(slug) {
    var list = (typeof PRODUCTS !== 'undefined') ? PRODUCTS : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].slug === slug) return list[i];
    }
    return null;
  }

  function normaliseBasket(raw) {
    if (!Array.isArray(raw)) return [];
    var seen = {};
    var clean = [];
    raw.forEach(function (item) {
      if (!item || typeof item.slug !== 'string' || seen[item.slug]) return;
      if (!productBySlug(item.slug)) return;
      var qty = parseInt(item.qty, 10);
      if (!isFinite(qty) || qty < 1) qty = 1;
      if (qty > 1000000) qty = 1000000;
      seen[item.slug] = true;
      clean.push({ slug: item.slug, qty: qty });
    });
    return clean;
  }

  function addToBasket(basket, slug, qty) {
    var next = normaliseBasket(basket);
    var amount = parseInt(qty, 10);
    if (!isFinite(amount) || amount < 1) amount = 1;
    for (var i = 0; i < next.length; i++) {
      if (next[i].slug === slug) {
        next[i].qty = Math.min(1000000, next[i].qty + amount);
        return next;
      }
    }
    if (productBySlug(slug)) next.push({ slug: slug, qty: amount });
    return next;
  }

  function setBasketQty(basket, slug, qty) {
    var amount = parseInt(qty, 10);
    return normaliseBasket(basket).map(function (item) {
      if (item.slug === slug) {
        item.qty = (!isFinite(amount) || amount < 1) ? 1 : Math.min(1000000, amount);
      }
      return item;
    });
  }

  function removeFromBasket(basket, slug) {
    return normaliseBasket(basket).filter(function (item) { return item.slug !== slug; });
  }

  function basketLines(basket) {
    return normaliseBasket(basket).map(function (item, index) {
      var product = productBySlug(item.slug);
      return (index + 1) + '. ' + product.name + ' — Quantity: ' + item.qty;
    });
  }

  function composeEnquiryMessage(values, basket) {
    var lines = [
      'Bulk quotation enquiry — Subhalaxmi Pet',
      '',
      'Name: ' + (values.name || ''),
      'Company: ' + (values.company || ''),
      'Business email: ' + (values.email || ''),
      'Phone: ' + (values.phone || ''),
      'Business type: ' + (values.businessType || ''),
      'Delivery location: ' + (values.delivery || ''),
      '',
      'Products requested:'
    ];
    var products = basketLines(basket);
    lines = lines.concat(products.length ? products : ['No catalogue product selected']);
    lines.push(
      '',
      'Product requirements: ' + (values.requirements || ''),
      'Required capacity: ' + (values.capacity || ''),
      'Overall quantity: ' + (values.quantity || ''),
      'Customisation requirements: ' + (values.customisation || ''),
      'Additional message: ' + (values.message || ''),
      '',
      'Please share pricing, minimum order quantity, pack details and next steps.'
    );
    return lines.join('\n');
  }

  function validateEnquiry(values) {
    var errors = {};
    if (!values.name || values.name.trim().length < 2) errors.name = 'Enter your full name.';
    if (!values.company || values.company.trim().length < 2) errors.company = 'Enter your company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email || '')) errors.email = 'Enter a valid business email address.';
    var digits = String(values.phone || '').replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) errors.phone = 'Enter a valid phone number with at least 10 digits.';
    if (!values.businessType) errors.businessType = 'Select your business type.';
    if (!values.delivery || values.delivery.trim().length < 2) errors.delivery = 'Enter the delivery city or location.';
    if (!values.requirements || values.requirements.trim().length < 5) errors.requirements = 'Describe the products or specification required.';
    return errors;
  }

  var api = {
    normaliseBasket: normaliseBasket,
    addToBasket: addToBasket,
    setBasketQty: setBasketQty,
    removeFromBasket: removeFromBasket,
    basketLines: basketLines,
    composeEnquiryMessage: composeEnquiryMessage,
    validateEnquiry: validateEnquiry,
    WHATSAPP_NUMBER: WHATSAPP_NUMBER,
    ENQUIRY_EMAIL: ENQUIRY_EMAIL
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (typeof document === 'undefined') return;

  function readBasket() {
    try {
      return normaliseBasket(JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]'));
    } catch (error) {
      return [];
    }
  }

  function saveBasket(basket) {
    var clean = normaliseBasket(basket);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean)); } catch (error) {}
    updateBasketCounts(clean);
    return clean;
  }

  function updateBasketCounts(basket) {
    var count = normaliseBasket(basket).length;
    document.querySelectorAll('[data-basket-count]').forEach(function (el) {
      el.textContent = String(count);
      el.setAttribute('aria-label', count + (count === 1 ? ' product' : ' products') + ' in enquiry basket');
    });
  }

  var toastTimer = null;
  function showToast(message) {
    var toast = document.querySelector('[data-toast]');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 3400);
  }

  function initNavigation() {
    var button = document.querySelector('[data-menu-button]');
    var drawer = document.querySelector('[data-mobile-drawer]');
    if (!button || !drawer) return;
    button.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  function initAddButtons() {
    document.querySelectorAll('[data-add-to-enquiry]').forEach(function (button) {
      button.addEventListener('click', function () {
        var slug = button.getAttribute('data-add-to-enquiry');
        var qtyInput = document.querySelector('[data-qty-for="' + slug + '"]');
        var qty = qtyInput ? qtyInput.value : 1;
        var basket = saveBasket(addToBasket(readBasket(), slug, qty));
        var product = productBySlug(slug);
        button.classList.add('added');
        var original = button.getAttribute('data-original-text') || button.textContent;
        button.setAttribute('data-original-text', original);
        button.textContent = 'Added ✓';
        window.setTimeout(function () {
          button.textContent = original;
          button.classList.remove('added');
        }, 2200);
        showToast((product ? product.name : 'Product') + ' added. Basket has ' + basket.length + (basket.length === 1 ? ' product.' : ' products.'));
        renderBasket();
      });
    });
  }

  function initCatalogue() {
    var grid = document.querySelector('[data-catalogue-grid]');
    if (!grid) return;
    var search = document.querySelector('[data-catalogue-search]');
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-product-card]'));
    var count = document.querySelector('[data-result-count]');
    var empty = document.querySelector('[data-empty-state]');
    var active = 'all';

    function apply() {
      var query = search ? search.value.trim().toLowerCase() : '';
      var visible = 0;
      cards.forEach(function (card) {
        var matchesCategory = active === 'all' || card.getAttribute('data-category') === active;
        var matchesSearch = !query || card.getAttribute('data-search').toLowerCase().indexOf(query) !== -1;
        var show = matchesCategory && matchesSearch;
        card.hidden = !show;
        if (show) visible++;
      });
      if (count) count.textContent = visible + (visible === 1 ? ' product' : ' products');
      if (empty) empty.classList.toggle('show', visible === 0);
    }

    if (search) search.addEventListener('input', apply);
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        active = chip.getAttribute('data-filter');
        chips.forEach(function (item) { item.setAttribute('aria-pressed', String(item === chip)); });
        apply();
      });
    });

    var params = new URLSearchParams(window.location.search);
    var requested = params.get('category');
    if (requested) {
      var match = chips.filter(function (chip) { return chip.getAttribute('data-filter') === requested; })[0];
      if (match) match.click();
    }
    apply();
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function categoryName(id) {
    var list = (typeof CATEGORIES !== 'undefined') ? CATEGORIES : [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].name;
    return id;
  }

  function renderBasket() {
    var container = document.querySelector('[data-basket-list]');
    if (!container) return;
    var basket = readBasket();
    updateBasketCounts(basket);
    if (!basket.length) {
      container.innerHTML = '<div class="empty-basket"><h3>Your enquiry basket is empty</h3><p>Add products from the catalogue, or describe your requirement in the form.</p><a class="btn secondary" href="/products">Browse products</a></div>';
    } else {
      container.innerHTML = basket.map(function (item) {
        var product = productBySlug(item.slug);
        return '<article class="basket-item">' +
          '<img src="' + escapeHtml(product.img) + '" alt="' + escapeHtml(product.alt) + '" width="1000" height="750" loading="lazy">' +
          '<div><h3><a href="/products/' + escapeHtml(product.slug) + '">' + escapeHtml(product.name) + '</a></h3>' +
          '<p>' + escapeHtml(categoryName(product.cat)) + ' · ' + escapeHtml(product.capacity) + '</p></div>' +
          '<div class="basket-controls"><label class="small" for="qty-' + escapeHtml(product.slug) + '">Qty</label>' +
          '<input class="qty-input" id="qty-' + escapeHtml(product.slug) + '" data-basket-qty="' + escapeHtml(product.slug) + '" type="number" min="1" max="1000000" step="1" value="' + item.qty + '">' +
          '<button class="remove-btn" type="button" data-remove-from-basket="' + escapeHtml(product.slug) + '">Remove</button></div>' +
          '</article>';
      }).join('');
    }

    container.querySelectorAll('[data-basket-qty]').forEach(function (input) {
      input.addEventListener('change', function () {
        saveBasket(setBasketQty(readBasket(), input.getAttribute('data-basket-qty'), input.value));
        renderBasket();
        syncRequirements();
      });
    });
    container.querySelectorAll('[data-remove-from-basket]').forEach(function (button) {
      button.addEventListener('click', function () {
        saveBasket(removeFromBasket(readBasket(), button.getAttribute('data-remove-from-basket')));
        renderBasket();
        syncRequirements();
        showToast('Product removed from enquiry basket.');
      });
    });
  }

  function syncRequirements() {
    var field = document.querySelector('[name="requirements"]');
    if (!field) return;
    var lines = basketLines(readBasket());
    var generated = lines.length ? 'Quotation requested for:\n' + lines.join('\n') : '';
    if (!field.value || field.getAttribute('data-generated') === 'true') {
      field.value = generated;
      field.setAttribute('data-generated', generated ? 'true' : 'false');
    }
  }

  function formValues(form) {
    var data = new FormData(form);
    return {
      name: String(data.get('name') || '').trim(),
      company: String(data.get('company') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      businessType: String(data.get('businessType') || '').trim(),
      requirements: String(data.get('requirements') || '').trim(),
      capacity: String(data.get('capacity') || '').trim(),
      quantity: String(data.get('quantity') || '').trim(),
      delivery: String(data.get('delivery') || '').trim(),
      customisation: String(data.get('customisation') || '').trim(),
      message: String(data.get('message') || '').trim(),
      website: String(data.get('website') || '').trim()
    };
  }

  function showErrors(form, errors) {
    form.querySelectorAll('.field').forEach(function (field) { field.classList.remove('invalid'); });
    Object.keys(errors).forEach(function (name) {
      var input = form.querySelector('[name="' + name + '"]');
      if (!input) return;
      var wrapper = input.closest('.field');
      if (wrapper) {
        wrapper.classList.add('invalid');
        var error = wrapper.querySelector('.error');
        if (error) error.textContent = errors[name];
      }
      input.setAttribute('aria-invalid', 'true');
    });
    form.querySelectorAll('input,select,textarea').forEach(function (input) {
      if (!errors[input.name]) input.removeAttribute('aria-invalid');
    });
  }

  function initEnquiryForm() {
    var form = document.querySelector('[data-enquiry-form]');
    if (!form) return;
    var status = form.querySelector('[data-form-status]');

    function submit(channel) {
      var values = formValues(form);
      if (values.website) {
        if (status) {
          status.className = 'form-status show error';
          status.textContent = 'This enquiry could not be prepared. Please remove the extra field entry and try again.';
        }
        return;
      }
      var errors = validateEnquiry(values);
      showErrors(form, errors);
      if (Object.keys(errors).length) {
        if (status) {
          status.className = 'form-status show error';
          status.textContent = 'Please correct the highlighted fields before preparing your enquiry.';
        }
        var first = form.querySelector('.field.invalid input,.field.invalid select,.field.invalid textarea');
        if (first) first.focus();
        return;
      }
      var message = composeEnquiryMessage(values, readBasket());
      var url;
      if (channel === 'email') {
        url = 'mailto:' + ENQUIRY_EMAIL + '?subject=' + encodeURIComponent('Bulk quotation enquiry — Subhalaxmi Pet') + '&body=' + encodeURIComponent(message);
      } else {
        url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
      }
      if (status) {
        status.className = 'form-status show info';
        status.textContent = 'Your enquiry is ready in ' + (channel === 'email' ? 'your email app' : 'WhatsApp') + '. Please press Send there to submit it; this website has not sent it yet.';
      }
      window.open(url, '_blank', 'noopener');
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      submit('whatsapp');
    });
    form.querySelectorAll('[data-submit-channel]').forEach(function (button) {
      button.addEventListener('click', function () { submit(button.getAttribute('data-submit-channel')); });
    });
  }

  function initRequestedProduct() {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('product');
    if (!slug || !productBySlug(slug)) return;
    var basket = readBasket();
    if (!basket.some(function (item) { return item.slug === slug; })) {
      saveBasket(addToBasket(basket, slug, 1));
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initRequestedProduct();
    updateBasketCounts(readBasket());
    initAddButtons();
    initCatalogue();
    renderBasket();
    syncRequirements();
    initEnquiryForm();
  });
})();
