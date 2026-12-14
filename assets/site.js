/* Subhalaxmi Pet demo interactions.
   Enquiry basket is stored only in the visitor's browser (localStorage).
   There is NO form backend: submission composes a WhatsApp or email
   message for the visitor to send. It never claims the enquiry was
   submitted by the website. Backend integration is pending: see the
   marked BACKEND INTEGRATION POINT in submitEnquiry() below.
   Basket lines are keyed by slug + variant; variants exist only where
   verified (Plastic Mug sizes). */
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

  function validVariant(product, variant) {
    if (!product || !Array.isArray(product.variants) || !product.variants.length) return '';
    return product.variants.indexOf(variant) !== -1 ? variant : product.variants[0];
  }

  function normaliseBasket(raw) {
    if (!Array.isArray(raw)) return [];
    var seen = {};
    var clean = [];
    raw.forEach(function (item) {
      if (!item || typeof item.slug !== 'string') return;
      var product = productBySlug(item.slug);
      if (!product) return;
      var variant = validVariant(product, item.variant);
      var key = item.slug + '|' + variant;
      if (seen[key]) return;
      var qty = parseInt(item.qty, 10);
      if (!isFinite(qty) || qty < 1) qty = 1;
      if (qty > 1000000) qty = 1000000;
      seen[key] = true;
      clean.push({ slug: item.slug, variant: variant, qty: qty });
    });
    return clean;
  }

  function addToBasket(basket, slug, qty, variant) {
    var next = normaliseBasket(basket);
    var product = productBySlug(slug);
    if (!product) return next;
    var chosen = validVariant(product, variant);
    var amount = parseInt(qty, 10);
    if (!isFinite(amount) || amount < 1) amount = 1;
    for (var i = 0; i < next.length; i++) {
      if (next[i].slug === slug && next[i].variant === chosen) {
        next[i].qty = Math.min(1000000, next[i].qty + amount);
        return next;
      }
    }
    next.push({ slug: slug, variant: chosen, qty: amount });
    return next;
  }

  function setBasketQty(basket, slug, qty, variant) {
    var amount = parseInt(qty, 10);
    var chosen = validVariant(productBySlug(slug), variant);
    return normaliseBasket(basket).map(function (item) {
      if (item.slug === slug && item.variant === chosen) {
        item.qty = (!isFinite(amount) || amount < 1) ? 1 : Math.min(1000000, amount);
      }
      return item;
    });
  }

  function setBasketVariant(basket, slug, fromVariant, toVariant) {
    var product = productBySlug(slug);
    var from = validVariant(product, fromVariant);
    var to = validVariant(product, toVariant);
    if (from === to) return normaliseBasket(basket);
    var next = [];
    normaliseBasket(basket).forEach(function (item) {
      if (item.slug === slug && item.variant === from) item = { slug: slug, variant: to, qty: item.qty };
      var existing = null;
      next.forEach(function (line) { if (line.slug === item.slug && line.variant === item.variant) existing = line; });
      if (existing) existing.qty = Math.min(1000000, existing.qty + item.qty);
      else next.push(item);
    });
    return next;
  }

  function removeFromBasket(basket, slug, variant) {
    var chosen = validVariant(productBySlug(slug), variant);
    return normaliseBasket(basket).filter(function (item) {
      return !(item.slug === slug && item.variant === chosen);
    });
  }

  function basketSummary(basket) {
    var lines = normaliseBasket(basket);
    var totalQty = lines.reduce(function (sum, item) { return sum + item.qty; }, 0);
    return { lines: lines.length, totalQty: totalQty };
  }

  function basketLines(basket) {
    return normaliseBasket(basket).map(function (item, index) {
      var product = productBySlug(item.slug);
      var variant = item.variant ? ' (' + (product.variantLabel || 'Variant') + ': ' + item.variant + ')' : '';
      return (index + 1) + '. ' + product.name + variant + ' — Quantity: ' + item.qty;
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
    var summary = basketSummary(basket);
    if (summary.lines) {
      lines.push('Enquiry summary: ' + summary.lines + (summary.lines === 1 ? ' product line' : ' product lines') + ', ' + summary.totalQty + ' pieces in total (quantities to be confirmed against MOQ and pack details).');
    }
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
    if (values.quantity && !/^[0-9][0-9,\s]*(pieces|pcs|units|kg|cartons|bags)?$/i.test(values.quantity.trim())) {
      errors.quantity = 'Enter a quantity such as 10,000 pieces, or leave this blank.';
    }
    return errors;
  }

  var api = {
    normaliseBasket: normaliseBasket,
    addToBasket: addToBasket,
    setBasketQty: setBasketQty,
    setBasketVariant: setBasketVariant,
    removeFromBasket: removeFromBasket,
    basketSummary: basketSummary,
    validVariant: validVariant,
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
    var header = document.querySelector('.site-header');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('scrolled', window.scrollY > 4);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    var button = document.querySelector('[data-menu-button]');
    var drawer = document.querySelector('[data-mobile-drawer]');
    if (!button || !drawer) return;
    function setOpen(open) {
      drawer.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    button.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('open'));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('open')) {
        setOpen(false);
        button.focus();
      }
    });
  }

  function initAddButtons() {
    document.querySelectorAll('[data-add-to-enquiry]').forEach(function (button) {
      button.addEventListener('click', function () {
        var slug = button.getAttribute('data-add-to-enquiry');
        var qtyInput = document.querySelector('[data-qty-for="' + slug + '"]');
        var qty = qtyInput ? qtyInput.value : 1;
        var variantInput = document.querySelector('[data-variant-for="' + slug + '"]');
        var basket = saveBasket(addToBasket(readBasket(), slug, qty, variantInput ? variantInput.value : ''));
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
    var clearButtons = Array.prototype.slice.call(document.querySelectorAll('[data-clear-filters]'));
    var active = 'all';

    function apply() {
      var terms = search ? search.value.trim().toLowerCase().split(/\s+/).filter(Boolean) : [];
      var visible = 0;
      cards.forEach(function (card) {
        var haystack = card.getAttribute('data-search').toLowerCase();
        var matchesCategory = active === 'all' || card.getAttribute('data-category') === active;
        var matchesSearch = terms.every(function (term) { return haystack.indexOf(term) !== -1; });
        var show = matchesCategory && matchesSearch;
        card.hidden = !show;
        if (show) visible++;
      });
      if (count) {
        count.textContent = 'Showing ' + visible + ' of ' + cards.length + ' products' +
          (active !== 'all' ? ' in ' + categoryName(active) : '') +
          (terms.length ? ' matching “' + search.value.trim() + '”' : '');
      }
      if (empty) empty.classList.toggle('show', visible === 0);
      clearButtons.forEach(function (button) {
        button.hidden = !(terms.length || active !== 'all');
      });
    }

    function clearFilters() {
      if (search) search.value = '';
      active = 'all';
      chips.forEach(function (item) { item.setAttribute('aria-pressed', String(item.getAttribute('data-filter') === 'all')); });
      apply();
      if (search) search.focus();
    }
    clearButtons.forEach(function (button) { button.addEventListener('click', clearFilters); });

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

  function initCompatibility() {
    var root = document.querySelector('[data-compat-matcher]');
    if (!root) return;
    var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-compat-size]'));
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-compat-card]'));
    var status = root.querySelector('[data-compat-status]');
    function select(size) {
      var visible = 0;
      cards.forEach(function (card) {
        var show = size === 'all' || card.getAttribute('data-compat-card') === size;
        card.hidden = !show;
        if (show) visible++;
      });
      buttons.forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.getAttribute('data-compat-size') === size));
      });
      if (status) {
        status.textContent = size === 'all'
          ? 'Showing all ' + visible + ' sized caps and closures in the catalogue.'
          : 'Showing ' + visible + (visible === 1 ? ' closure' : ' closures') + ' listed at ' + size + 'mm nominal size. Fit depends on the exact neck finish and must be confirmed with Subhalaxmi Pet.';
      }
    }
    buttons.forEach(function (button) {
      button.addEventListener('click', function () { select(button.getAttribute('data-compat-size')); });
    });
    var params = new URLSearchParams(window.location.search);
    var requested = params.get('neck');
    select(buttons.some(function (b) { return b.getAttribute('data-compat-size') === requested; }) ? requested : 'all');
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
        var lineId = product.slug + (item.variant ? '-' + item.variant.replace(/[^a-z0-9]+/gi, '-').toLowerCase() : '');
        var variantSelect = '';
        if (Array.isArray(product.variants) && product.variants.length) {
          variantSelect = '<label class="small" for="variant-' + escapeHtml(lineId) + '">' + escapeHtml(product.variantLabel || 'Variant') + '</label>' +
            '<select class="variant-select" id="variant-' + escapeHtml(lineId) + '" data-basket-variant="' + escapeHtml(product.slug) + '" data-from-variant="' + escapeHtml(item.variant) + '">' +
            product.variants.map(function (option) {
              return '<option' + (option === item.variant ? ' selected' : '') + '>' + escapeHtml(option) + '</option>';
            }).join('') + '</select>';
        }
        return '<article class="basket-item">' +
          '<img src="' + escapeHtml(product.img + '?v=3') + '" alt="' + escapeHtml(product.alt) + '" width="1000" height="750" loading="lazy">' +
          '<div><h3><a href="/products/' + escapeHtml(product.slug) + '">' + escapeHtml(product.name) + '</a></h3>' +
          '<p>' + escapeHtml(categoryName(product.cat)) + ' · ' + escapeHtml(product.capacity) + '</p></div>' +
          '<div class="basket-controls">' + variantSelect +
          '<label class="small" for="qty-' + escapeHtml(lineId) + '">Qty</label>' +
          '<input class="qty-input" id="qty-' + escapeHtml(lineId) + '" data-basket-qty="' + escapeHtml(product.slug) + '" data-variant="' + escapeHtml(item.variant) + '" type="number" min="1" max="1000000" step="1" value="' + item.qty + '">' +
          '<button class="remove-btn" type="button" data-remove-from-basket="' + escapeHtml(product.slug) + '" data-variant="' + escapeHtml(item.variant) + '">Remove</button></div>' +
          '</article>';
      }).join('');
    }

    container.querySelectorAll('[data-basket-qty]').forEach(function (input) {
      input.addEventListener('change', function () {
        saveBasket(setBasketQty(readBasket(), input.getAttribute('data-basket-qty'), input.value, input.getAttribute('data-variant')));
        renderBasket();
        syncRequirements();
      });
    });
    container.querySelectorAll('[data-basket-variant]').forEach(function (select) {
      select.addEventListener('change', function () {
        saveBasket(setBasketVariant(readBasket(), select.getAttribute('data-basket-variant'), select.getAttribute('data-from-variant'), select.value));
        renderBasket();
        syncRequirements();
      });
    });
    container.querySelectorAll('[data-remove-from-basket]').forEach(function (button) {
      button.addEventListener('click', function () {
        saveBasket(removeFromBasket(readBasket(), button.getAttribute('data-remove-from-basket'), button.getAttribute('data-variant')));
        renderBasket();
        syncRequirements();
        showToast('Product removed from enquiry basket.');
      });
    });

    var summaryEl = document.querySelector('[data-basket-summary]');
    if (summaryEl) {
      var summary = basketSummary(basket);
      summaryEl.hidden = summary.lines === 0;
      summaryEl.innerHTML = summary.lines
        ? '<strong>Enquiry summary:</strong> ' + summary.lines + (summary.lines === 1 ? ' product line' : ' product lines') +
          ' · ' + summary.totalQty + ' pieces in total. Quantities are enquiry quantities; MOQ and pack details are confirmed by the company.'
        : '';
    }
    var clearBasket = document.querySelector('[data-clear-basket]');
    if (clearBasket) {
      clearBasket.hidden = basket.length === 0;
      clearBasket.onclick = function () {
        saveBasket([]);
        renderBasket();
        syncRequirements();
        showToast('Enquiry basket cleared.');
      };
    }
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

    /* Single submission path for both channels.
       BACKEND INTEGRATION POINT: when a real form backend exists, send
       { channel, values, basket } from here (server-side validation,
       spam protection, notifications, file upload) and only then show
       a submitted confirmation. Until then this composes a WhatsApp or
       email message and never claims the website submitted anything. */
    function submitEnquiry(channel, values, basket) {
      var message = composeEnquiryMessage(values, basket);
      if (channel === 'email') {
        return 'mailto:' + ENQUIRY_EMAIL + '?subject=' + encodeURIComponent('Bulk quotation enquiry — Subhalaxmi Pet') + '&body=' + encodeURIComponent(message);
      }
      return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
    }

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
      var url = submitEnquiry(channel, values, readBasket());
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
    initCompatibility();
    renderBasket();
    syncRequirements();
    initEnquiryForm();
  });
})();
