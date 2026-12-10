/* Logika website The Edge Harau Glamping (versi statis). Data ada di assets/data.js */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  if (!D) return;
  var B = D.business;
  var TZ = "Asia/Jakarta";
  var DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  var DAY_MS = 86400000;

  // ---------- helper ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function rp(n) { return "Rp" + new Intl.NumberFormat("id-ID").format(n); }
  function toWa(phone) {
    var d = String(phone).replace(/\D/g, "");
    if (d.indexOf("62") === 0) return d;
    if (d.charAt(0) === "0") return "62" + d.slice(1);
    return d;
  }
  function waLink(phone, msg) {
    var base = "https://wa.me/" + toWa(phone);
    return msg ? base + "?text=" + encodeURIComponent(msg) : base;
  }
  function fmtPhone(phone) {
    var d = String(phone).replace(/\D/g, "");
    if (d.indexOf("62") === 0) d = "0" + d.slice(2);
    return d.replace(/^(\d{4})(\d{4})(\d+)$/, "$1-$2-$3");
  }
  function catName(slug) {
    for (var i = 0; i < D.categories.length; i++) if (D.categories[i].slug === slug) return D.categories[i].name;
    return slug;
  }
  function findProduct(slug) {
    for (var i = 0; i < D.products.length; i++) if (D.products[i].slug === slug) return D.products[i];
    return null;
  }
  function qs(name) {
    var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
  }
  function priceHtml(p) {
    if (p.priceLabel) return esc(p.priceLabel);
    if (p.priceWeekday && p.priceWeekend && p.priceWeekday !== p.priceWeekend) {
      return rp(p.priceWeekday) + ' <span class="muted">weekday ·</span><br>' + rp(p.priceWeekend) + ' <span class="muted">weekend / malam</span>';
    }
    var v = p.priceWeekday || p.priceWeekend;
    return v ? rp(v) + ' <span class="muted">/ malam</span>' : "Tanyakan harga via WhatsApp";
  }
  function metaLine(p) {
    return esc(catName(p.category)) + (p.capacity ? " · maks. " + p.capacity + " orang" : "");
  }
  function productCard(p) {
    var href = "produk-detail.html?slug=" + encodeURIComponent(p.slug);
    return '<article class="card product">' +
      '<a class="thumb" href="' + href + '" tabindex="-1" aria-hidden="true"><img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt) + '" width="1200" height="840" loading="lazy"></a>' +
      '<div class="body"><p class="meta">' + metaLine(p) + "</p>" +
      '<h3><a href="' + href + '">' + esc(p.name) + "</a></h3>" +
      '<p class="desc">' + esc(p.shortDescription) + "</p>" +
      '<p class="price">' + priceHtml(p) + "</p></div></article>";
  }

  // ---------- waktu WIB ----------
  function jakartaNow(date) {
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date || new Date());
    var get = function (t) { for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value; return ""; };
    var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var h = Number(get("hour")) % 24, m = Number(get("minute"));
    return { day: map[get("weekday")] || 0, minutes: h * 60 + m, label: String(h).padStart(2, "0") + "." + String(m).padStart(2, "0") + " WIB" };
  }
  function todayJakartaISO() {
    return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  }
  function toMin(t) { var a = String(t || "0:0").split(":"); return Number(a[0]) * 60 + Number(a[1] || 0); }
  function hourRow(day) { for (var i = 0; i < D.hours.length; i++) if (D.hours[i].day === day) return D.hours[i]; return null; }
  function describeHour(r) {
    if (!r) return "Tidak ada data";
    if (r.closed) return "Tutup";
    if (r.is24h) return "Buka 24 jam";
    return r.open.replace(":", ".") + " – " + r.close.replace(":", ".") + " WIB";
  }
  function isOpenNow() {
    var now = jakartaNow();
    var r = hourRow(now.day);
    if (r && !r.closed) {
      if (r.is24h) return true;
      var o = toMin(r.open), c = toMin(r.close);
      if (c > o ? (now.minutes >= o && now.minutes < c) : now.minutes >= o) return true;
    }
    var y = hourRow((now.day + 6) % 7);
    if (y && !y.closed && !y.is24h && toMin(y.close) <= toMin(y.open) && now.minutes < toMin(y.close)) return true;
    return false;
  }

  // ---------- harga ----------
  function toUtc(v) {
    var a = String(v).split("-").map(Number);
    if (!a[0] || !a[1] || !a[2]) return NaN;
    return Date.UTC(a[0], a[1] - 1, a[2]);
  }
  /* Malam Jumat & malam Sabtu (menginap Jumat→Sabtu dan Sabtu→Minggu) memakai tarif weekend. */
  function calcStay(p, inD, outD, units) {
    var a = toUtc(inD), b = toUtc(outD);
    var nights = isNaN(a) || isNaN(b) ? 0 : Math.round((b - a) / DAY_MS);
    if (nights <= 0) return { nights: 0, wd: 0, we: 0, total: 0 };
    var wdP = p.priceWeekday || p.priceWeekend || 0, weP = p.priceWeekend || p.priceWeekday || 0;
    var wd = 0, we = 0;
    for (var i = 0; i < nights; i++) {
      var day = new Date(a + i * DAY_MS).getUTCDay();
      if (day === 5 || day === 6) we++; else wd++;
    }
    return { nights: nights, wd: wd, we: we, total: (wd * wdP + we * weP) * Math.max(1, units || 1) };
  }
  function fmtDate(v) {
    var t = toUtc(v);
    if (isNaN(t)) return v;
    return new Intl.DateTimeFormat("id-ID", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(t));
  }

  // ---------- umum ----------
  function initCommon() {
    var btn = $(".menu-btn"), nav = $("#mobile-nav");
    if (btn && nav) {
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      });
    }
    var waGeneral = waLink(B.whatsapp1, "Halo " + B.name + ", saya ingin bertanya tentang glamping.");
    $all("[data-wa]").forEach(function (a) { a.href = waGeneral; });
    $all("[data-bind]").forEach(function (el) {
      var k = el.getAttribute("data-bind");
      if (k === "wa1" || k === "wa2") {
        var num = k === "wa1" ? B.whatsapp1 : B.whatsapp2;
        el.textContent = fmtPhone(num);
        if (el.tagName === "A") el.href = waLink(num);
      } else if (k === "rating") {
        el.textContent = B.googleRating + "/5 dari " + B.googleReviewCount + " ulasan di Google Maps";
      } else if (k === "maps") {
        el.href = B.mapsListingUrl;
      } else if (k === "year") {
        el.textContent = new Date().getFullYear();
      } else if (B[k] != null) {
        el.textContent = B[k];
      }
    });
    $all("[data-disclaimer]").forEach(function (el) { el.textContent = B.priceDisclaimer; });
  }

  // ---------- beranda ----------
  function initHome() {
    var box = $("#featured");
    if (box) box.innerHTML = D.products.filter(function (p) { return p.featured; }).map(productCard).join("");
    var hl = $("#highlights");
    if (hl) hl.innerHTML = D.highlights.map(function (h) {
      return '<div class="card feature"><span class="check" aria-hidden="true">' + ICON_CHECK + "</span><h3>" + esc(h.title) + "</h3><p>" + esc(h.text) + "</p></div>";
    }).join("");
  }

  // ---------- produk ----------
  function initProducts() {
    var list = $("#product-list"), chips = $("#category-chips"), search = $("#search"), empty = $("#empty");
    var current = qs("kategori");
    if (current && !D.categories.some(function (c) { return c.slug === current; })) current = "";
    chips.innerHTML = '<button type="button" class="chip" data-cat="">Semua</button>' +
      D.categories.map(function (c) { return '<button type="button" class="chip" data-cat="' + esc(c.slug) + '">' + esc(c.name) + "</button>"; }).join("");
    function render() {
      var q = search.value.trim().toLowerCase();
      var items = D.products.filter(function (p) {
        if (current && p.category !== current) return false;
        if (!q) return true;
        return (p.name + " " + p.shortDescription + " " + p.description + " " + catName(p.category)).toLowerCase().indexOf(q) !== -1;
      });
      list.innerHTML = items.map(productCard).join("");
      empty.hidden = items.length > 0;
      $all(".chip", chips).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cat") === current ? "true" : "false"); });
      $("#result-count").textContent = items.length + " layanan ditemukan";
    }
    chips.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      current = b.getAttribute("data-cat");
      var url = current ? "?kategori=" + encodeURIComponent(current) : location.pathname;
      history.replaceState(null, "", url);
      render();
    });
    search.addEventListener("input", render);
    render();
  }

  // ---------- detail ----------
  function initDetail() {
    var p = findProduct(qs("slug"));
    var box = $("#detail");
    if (!p) {
      box.innerHTML = '<div class="card empty"><h1 class="section-title">Layanan tidak ditemukan</h1><p class="note">Mungkin tautannya salah atau layanan sudah tidak tersedia.</p><p style="margin-top:1rem"><a class="btn btn-primary" href="produk.html">Lihat semua layanan</a></p></div>';
      document.title = "Layanan tidak ditemukan | " + B.name;
      return;
    }
    document.title = p.name + " | " + B.name;
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", p.shortDescription);
    var ogt = $('meta[property="og:title"]'); if (ogt) ogt.setAttribute("content", p.name + " | " + B.name);
    var ogd = $('meta[property="og:description"]'); if (ogd) ogd.setAttribute("content", p.shortDescription);
    var canon = $('link[rel="canonical"]'), ogu = $('meta[property="og:url"]');
    var cu = "https://revhandaniel6.github.io/the-edge-harau-glamping/produk-detail.html?slug=" + encodeURIComponent(p.slug);
    if (canon) canon.setAttribute("href", cu); if (ogu) ogu.setAttribute("content", cu);
    var msg = "Halo " + B.name + ", saya ingin bertanya tentang " + p.name + ".";
    box.innerHTML =
      '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Beranda</a> / <a href="produk.html">Tenda &amp; Layanan</a> / <span aria-current="page">' + esc(p.name) + "</span></nav>" +
      '<div class="detail"><div><img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt) + '" width="1200" height="840"><p class="placeholder-note">' + (p.image.indexOf("images/foto/") === 0 ? "Foto suasana area The Edge Harau dari pengunjung (Google Maps), bukan foto khusus tipe ini." : "Foto sementara — akan diganti foto asli.") + '</p></div>' +
      '<div><p class="meta">' + metaLine(p) + '</p><h1 class="section-title">' + esc(p.name) + "</h1>" +
      '<p style="margin-top:1rem">' + esc(p.description) + "</p>" +
      (p.features && p.features.length ? "<ul>" + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" : "") +
      '<p class="price" style="font-size:1.1rem">' + priceHtml(p) + "</p>" +
      '<p class="note">* ' + esc(B.priceDisclaimer) + (p.priceWeekend && p.priceWeekday ? " Tarif weekend berlaku untuk malam Jumat dan malam Sabtu." : "") + "</p>" +
      '<div class="btn-row" style="margin-top:1.5rem">' +
      (p.bookable ? '<a class="btn btn-lamp" href="reservasi.html?tenda=' + encodeURIComponent(p.slug) + '">Reservasi tenda ini</a>' : "") +
      '<a class="btn btn-wa" href="' + waLink(B.whatsapp1, msg) + '" target="_blank" rel="noopener">' + ICON_WA + "Tanya via WhatsApp</a></div></div></div>";
  }

  // ---------- galeri ----------
  function initGallery() {
    var grid = $("#gallery"), chips = $("#gallery-chips"), lb = $("#lightbox");
    var cats = [];
    D.gallery.forEach(function (g) { if (cats.indexOf(g.category) === -1) cats.push(g.category); });
    var current = "", visible = [], idx = 0, lastFocus = null;
    chips.innerHTML = '<button type="button" class="chip" data-cat="">Semua</button>' + cats.map(function (c) { return '<button type="button" class="chip" data-cat="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
    function render() {
      visible = D.gallery.filter(function (g) { return !current || g.category === current; });
      grid.innerHTML = visible.map(function (g, i) {
        return '<button type="button" class="card gallery-item" data-i="' + i + '" aria-label="Perbesar: ' + esc(g.title) + '"><img src="' + esc(g.image) + '" alt="' + esc(g.alt) + '" width="1200" height="840" loading="lazy"><span>' + esc(g.title) + (g.credit ? ' <small class="credit">· Foto: ' + esc(g.credit) + "</small>" : "") + "</span></button>";
      }).join("");
      $all(".chip", chips).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cat") === current ? "true" : "false"); });
    }
    function show(i) {
      idx = (i + visible.length) % visible.length;
      var g = visible[idx];
      $("img", lb).src = g.image; $("img", lb).alt = g.alt;
      $("figcaption", lb).textContent = g.title + " (" + (idx + 1) + "/" + visible.length + ")";
    }
    function open(i) { lastFocus = document.activeElement; show(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); $(".lb-close", lb).focus(); }
    function close() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); if (lastFocus) lastFocus.focus(); }
    chips.addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (!b) return; current = b.getAttribute("data-cat"); render(); });
    grid.addEventListener("click", function (e) { var b = e.target.closest(".gallery-item"); if (b) open(Number(b.getAttribute("data-i"))); });
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", function () { show(idx - 1); });
    $(".lb-next", lb).addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "ArrowRight") show(idx + 1);
      else if (e.key === "Tab") {
        var f = $all("button", lb), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    render();
  }

  // ---------- reservasi ----------
  function initReservation() {
    var form = $("#reservation-form");
    var sel = $("#tent"), inD = $("#checkIn"), outD = $("#checkOut"), guests = $("#guests"), units = $("#units");
    var bookable = D.products.filter(function (p) { return p.bookable; });
    sel.innerHTML = '<option value="">— Pilih tenda —</option>' + bookable.map(function (p) {
      var price = p.priceLabel ? p.priceLabel : rp(p.priceWeekday) + (p.priceWeekend && p.priceWeekend !== p.priceWeekday ? " / " + rp(p.priceWeekend) : "");
      return '<option value="' + esc(p.slug) + '">' + esc(p.name) + (p.capacity ? " (maks. " + p.capacity + " orang)" : "") + " — " + esc(price) + "</option>";
    }).join("");
    var pre = qs("tenda"); if (pre && findProduct(pre)) sel.value = pre;
    var today = todayJakartaISO();
    inD.min = today; outD.min = today;

    function setErr(id, msg) {
      var input = document.getElementById(id), el = document.getElementById(id + "-error");
      if (msg) { input.setAttribute("aria-invalid", "true"); el.textContent = msg; el.hidden = false; }
      else { input.removeAttribute("aria-invalid"); el.textContent = ""; el.hidden = true; }
    }
    function updateSummary() {
      var p = findProduct(sel.value), box = $("#estimate");
      if (inD.value) outD.min = inD.value;
      if (!p || !inD.value || !outD.value) { box.innerHTML = '<p class="small">Pilih tenda dan tanggal untuk melihat estimasi biaya.</p>'; return; }
      var s = calcStay(p, inD.value, outD.value, Number(units.value) || 1);
      if (s.nights <= 0) { box.innerHTML = '<p class="small">Tanggal check-out harus setelah check-in.</p>'; return; }
      box.innerHTML = '<dl><dt>Tenda</dt><dd>' + esc(p.name) + ' × ' + (Number(units.value) || 1) + "</dd>" +
        "<dt>Lama menginap</dt><dd>" + s.nights + " malam</dd>" +
        "<dt>Malam weekday</dt><dd>" + s.wd + "</dd><dt>Malam weekend</dt><dd>" + s.we + "</dd>" +
        '<dt>Estimasi total</dt><dd class="total">' + (p.priceLabel ? "±" : "") + rp(s.total) + "</dd></dl>" +
        '<p class="note">' + esc(B.priceDisclaimer) + " Tarif weekend berlaku untuk malam Jumat dan malam Sabtu.</p>";
    }
    [sel, inD, outD, units].forEach(function (el) { el.addEventListener("change", updateSummary); el.addEventListener("input", updateSummary); });
    updateSummary();

    function code() {
      var t = todayJakartaISO().replace(/-/g, "").slice(2);
      var r = "";
      var arr = new Uint8Array(3);
      (window.crypto || window.msCrypto).getRandomValues(arr);
      for (var i = 0; i < arr.length; i++) r += arr[i].toString(16).padStart(2, "0");
      return "EH-" + t + "-" + r.toUpperCase();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if ($("#website").value) return; // honeypot terisi = bot
      var name = $("#name").value.trim();
      var phone = $("#phone").value.trim().replace(/[\s-]/g, "");
      var p = findProduct(sel.value);
      var g = Number(guests.value), u = Number(units.value) || 1;
      var notes = $("#notes").value.trim();
      var errors = {};
      if (name.length < 2) errors.name = "Nama minimal 2 huruf";
      else if (name.length > 80) errors.name = "Nama terlalu panjang";
      if (!/^(\+62|62|0)8\d{7,12}$/.test(phone)) errors.phone = "Nomor WhatsApp tidak valid (contoh: 081234567890)";
      if (!p) errors.tent = "Pilih tenda terlebih dahulu";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(inD.value)) errors.checkIn = "Tanggal check-in wajib diisi";
      else if (inD.value < today) errors.checkIn = "Tanggal check-in tidak boleh sebelum hari ini";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(outD.value)) errors.checkOut = "Tanggal check-out wajib diisi";
      else if (inD.value && outD.value <= inD.value) errors.checkOut = "Tanggal check-out harus setelah check-in";
      else if (inD.value && calcStay({ priceWeekday: 1 }, inD.value, outD.value).nights > 30) errors.checkOut = "Maksimal 30 malam per reservasi";
      if (!g || g < 1 || Math.floor(g) !== g) errors.guests = "Minimal 1 tamu";
      else if (g > 60) errors.guests = "Maksimal 60 tamu";
      else if (p && p.capacity && g > p.capacity * u) errors.guests = p.name + " maksimal " + p.capacity + " orang per tenda. Tambah jumlah tenda atau pilih tenda lain.";
      if (!u || u < 1 || u > 17) errors.units = "Jumlah tenda 1–17";
      if (notes.length > 500) errors.notes = "Catatan maksimal 500 karakter";
      ["name", "phone", "tent", "checkIn", "checkOut", "guests", "units", "notes"].forEach(function (k) { setErr(k, errors[k]); });
      var keys = Object.keys(errors);
      var alertBox = $("#form-alert");
      if (keys.length) {
        alertBox.className = "alert alert-error"; alertBox.hidden = false;
        alertBox.textContent = "Periksa kembali isian yang ditandai merah.";
        document.getElementById(keys[0] === "tent" ? "tent" : keys[0]).focus();
        return;
      }
      var s = calcStay(p, inD.value, outD.value, u);
      var c = code();
      var lines = [
        "Halo " + B.name + ", saya ingin reservasi:",
        "",
        "Kode: " + c,
        "Nama: " + name,
        "No. WA: " + phone,
        "Tenda: " + p.name + " x " + u,
        "Check-in: " + fmtDate(inD.value),
        "Check-out: " + fmtDate(outD.value),
        "Lama: " + s.nights + " malam (" + s.wd + " weekday, " + s.we + " weekend)",
        "Jumlah tamu: " + g + " orang",
        "Estimasi total: " + (p.priceLabel ? "±" : "") + rp(s.total)
      ];
      if (notes) lines.push("Catatan: " + notes);
      lines.push("", "Mohon info ketersediaan dan total biayanya. Terima kasih.");
      var url = waLink(B.whatsapp1, lines.join("\n"));
      alertBox.hidden = true;
      var done = $("#reservation-done");
      $("#done-code").textContent = c;
      $("#done-summary").innerHTML = "<dl><dt>Nama</dt><dd>" + esc(name) + "</dd><dt>Tenda</dt><dd>" + esc(p.name) + " × " + u + "</dd>" +
        "<dt>Check-in</dt><dd>" + esc(fmtDate(inD.value)) + "</dd><dt>Check-out</dt><dd>" + esc(fmtDate(outD.value)) + "</dd>" +
        "<dt>Lama</dt><dd>" + s.nights + " malam</dd><dt>Tamu</dt><dd>" + g + " orang</dd>" +
        '<dt>Estimasi total</dt><dd class="total">' + (p.priceLabel ? "±" : "") + rp(s.total) + "</dd></dl>";
      var a = $("#done-wa"); a.href = url;
      form.hidden = true; done.hidden = false;
      done.scrollIntoView({ block: "start" });
      $("#done-title").focus();
    });
    $("#edit-again").addEventListener("click", function () {
      $("#reservation-done").hidden = true; form.hidden = false; $("#name").focus();
    });
  }

  // ---------- kontak ----------
  function initContact() {
    var now = jakartaNow();
    var open = isOpenNow();
    var st = $("#open-status");
    st.className = "status " + (open ? "open" : "closed");
    st.textContent = (open ? "Buka sekarang" : "Tutup sekarang") + " · " + now.label;
    var tb = $("#hours-body");
    var order = [1, 2, 3, 4, 5, 6, 0];
    tb.innerHTML = order.map(function (d) {
      return '<tr class="' + (d === now.day ? "today" : "") + '"><td>' + DAY_NAMES[d] + (d === now.day ? " (hari ini)" : "") + "</td><td>" + esc(describeHour(hourRow(d))) + "</td></tr>";
    }).join("");
    var map = $("#map");
    if (map && !map.getAttribute("src")) {
      map.src = "https://maps.google.com/maps?q=" + B.latitude + "," + B.longitude + "&z=15&hl=id&output=embed";
    }
  }

  var ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>';
  var ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3a.4.4 0 000-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 001.8-1.3 2.3 2.3 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';

  document.addEventListener("DOMContentLoaded", function () {
    initCommon();
    var page = document.body.getAttribute("data-page");
    if (page === "home") initHome();
    if (page === "produk") initProducts();
    if (page === "detail") initDetail();
    if (page === "galeri") initGallery();
    if (page === "reservasi") initReservation();
    if (page === "kontak") initContact();
  });
})();
