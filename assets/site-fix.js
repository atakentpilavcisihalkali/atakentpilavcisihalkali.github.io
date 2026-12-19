(function () {
  "use strict";

  var products = [
    ["Pilavlar", "Tavuklu Pilav", "Tavuklu nohutlu taze pilav", 130, "assets/customer/chicken-rice.webp"],
    ["Pilavlar", "1.5 Porsiyon Tavuklu Pilav", "Nohutlu tavuklu pilav", 150, "assets/customer/pilav-tabaği.jpg"],
    ["Pilavlar", "Duble Porsiyon Pilav", "Büyük porsiyon tavuklu pilav", 200, "assets/customer/pilav-tabaği.jpg"],
    ["Yemekler", "Taş Kebabı", "Taş fırın kıvamında kebap", 120, "assets/customer/tas-kebabi.jpg"],
    ["Yemekler", "Ciğer", "Mevsim yanında ciğer", 120, "assets/customer/ciger.jpg"],
    ["Yemekler", "Kavurma", "Kavurma porsiyon", 120, "assets/customer/kavurma.jpg"],
    ["Yemekler", "Tavuk Suyu Çorba", "Günün sıcak çorbası", 120, "assets/customer/chicken-soup.png"],
    ["Yemekler", "Mercimek Çorbası", "Kırmızı mercimek çorbası", 120, "assets/customer/lentil-soup.png"],
    ["Yemekler", "Kuru Fasulye", "Ev yapımı kuru fasulye", 120, "assets/customer/white-beans.png"],
    ["Kahvaltılar", "Karışık Tost", "Karışık tost", 40, "assets/customer/karışık-tost.jpg"],
    ["Kahvaltılar", "Sucuklu Tost", "Sucuklu tost", 40, "assets/customer/sucuklu-tost.jpg"],
    ["Kahvaltılar", "Kaşarlı Tost", "Kaşarlı tost", 40, "assets/customer/kasarlı-tost.jpg"],
    ["Börekler", "1 Kg Börek", "1 kilogram günlük börek", 150, "assets/customer/borek.jpg"],
    ["Börekler", "1 Kg Sütlü Börek", "Porsiyon veya kiloluk sütlü börek", 150, "assets/customer/sutlu-borek.jpg"],
    ["Börekler", "Peynirli Börek", "Peynirli börek", 150, "assets/customer/borek.jpg"],
    ["Börekler", "Patatesli Börek", "Patatesli börek", 150, "assets/customer/patatesli-borek.jpg"],
    ["Börekler", "Küt Börek", "Adet küt börek", 15, "assets/customer/kut-borek.jpg"],
    ["Börekler", "Poğaça Çeşitleri", "Günlük poğaça çeşitleri", 25, "assets/customer/pogaca.jpg"],
    ["Börekler", "Dereotlu Poğaça", "Dereotlu poğaça", 30, "assets/customer/dereotlu-pogaca.jpg"],
    ["Börekler", "Açma Çeşitleri", "Günlük açma", 25, "assets/customer/acma.jpg"],
    ["Börekler", "Simit", "Adet çıtır simit", 25, "assets/customer/simit.jpg"],
    ["İçecekler", "Çay", "Demleme çay", 25, "assets/customer/cay.jpg"],
    ["İçecekler", "Türk Kahvesi", "Türk kahvesi", 50, "assets/customer/turk-kahvesi.jpg"],
    ["İçecekler", "Nescafe", "Nescafe", 50, "assets/customer/nescafe.jpg"],
    ["İçecekler", "Su", "Pet şişe su", 10, "assets/customer/su.jpg"],
    ["İçecekler", "Ayran", "Ayran", 20, "assets/customer/ayran.jpg"],
    ["İçecekler", "Şişe Meşrubatlar", "Şişe meşrubat", 80, "assets/customer/sise-mesrubat.jpg"],
    ["İçecekler", "Şişe Ayran", "Şişe ayran", 40, "assets/customer/sise-ayran.jpg"],
    ["İçecekler", "Kutu Ayran", "Kutu ayran", 50, "assets/customer/kutu-ayran.jpg"],
    ["İçecekler", "Sade Soda", "Sade soda", 30, "assets/customer/sade-soda.jpg"]
  ];

  var category = "Tümü";
  var cart = {};

  try {
    cart = JSON.parse(localStorage.getItem("atakentCart") || "{}") || {};
  } catch (error) {
    cart = {};
  }

  function money(value) {
    return value.toLocaleString("tr-TR") + " ₺";
  }

  function renderTabs() {
    var tabs = document.getElementById("tabs");
    if (!tabs) return;
    var categories = ["Tümü"].concat(products.map(function (item) { return item[0]; }).filter(function (value, index, array) { return array.indexOf(value) === index; }));
    tabs.innerHTML = categories.map(function (item) {
      return '<button class="tab' + (item === category ? ' on' : '') + '" data-fix-cat="' + item + '">' + item + "</button>";
    }).join("");
  }

  function renderGrid() {
    var grid = document.getElementById("grid");
    if (!grid) return;
    grid.innerHTML = products.map(function (item, index) {
      if (category !== "Tümü" && item[0] !== category) return "";
      return '<article class="card"><div class="photo"><img src="' + item[4] + '" alt="' + item[1] + '" loading="lazy"></div><div class="info"><h3>' + item[1] + '</h3><p>' + item[2] + '</p><div class="row"><span class="price">' + money(item[3]) + '</span><button class="add" data-fix-add="' + index + '" aria-label="' + item[1] + ' sepete ekle">+</button></div></div></article>';
    }).join("");
  }

  function renderCart() {
    var count = 0;
    var total = 0;
    var lines = document.getElementById("lines");
    var countElement = document.getElementById("cnt");
    var totalElement = document.getElementById("total");
    var lineHtml = [];

    Object.keys(cart).forEach(function (index) {
      var quantity = cart[index];
      if (!quantity) return;
      var item = products[index];
      count += quantity;
      total += quantity * item[3];
      lineHtml.push('<div class="line"><span>' + item[1] + '<br><small style="color:var(--muted)">' + money(item[3]) + '</small></span><span class="q"><button data-fix-minus="' + index + '">−</button> ' + quantity + ' <button data-fix-plus="' + index + '">+</button></span></div>');
    });

    if (lines) lines.innerHTML = lineHtml.length ? lineHtml.join("") : '<p style="color:var(--muted)">Sepetiniz boş.</p>';
    if (countElement) countElement.textContent = count;
    if (totalElement) totalElement.textContent = money(total);
    localStorage.setItem("atakentCart", JSON.stringify(cart));
  }

  function openCart() {
    var drawer = document.getElementById("drawer");
    var backdrop = document.getElementById("drawer-backdrop");
    if (drawer) drawer.classList.add("open");
    if (backdrop) backdrop.classList.add("open");
  }

  function closeCart() {
    var drawer = document.getElementById("drawer");
    var backdrop = document.getElementById("drawer-backdrop");
    if (drawer) drawer.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");
  }

  function scrollToSection(id) {
    var target = document.getElementById(id);
    if (!target) return false;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", "#" + id);
    return true;
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (target.dataset.fixCat) {
      category = target.dataset.fixCat;
      renderTabs();
      renderGrid();
    }
    if (target.dataset.fixAdd) {
      var addIndex = target.dataset.fixAdd;
      cart[addIndex] = (cart[addIndex] || 0) + 1;
      renderCart();
      target.textContent = "✓";
      setTimeout(function () { target.textContent = "+"; }, 700);
    }
    if (target.dataset.fixPlus) {
      var plusIndex = target.dataset.fixPlus;
      cart[plusIndex] = (cart[plusIndex] || 0) + 1;
      renderCart();
    }
    if (target.dataset.fixMinus) {
      var minusIndex = target.dataset.fixMinus;
      cart[minusIndex] = (cart[minusIndex] || 0) - 1;
      if (cart[minusIndex] <= 0) delete cart[minusIndex];
      renderCart();
    }
  });

  document.querySelectorAll('a[href="#menu"], a[href="#hakkimizda"], a[href="#konum"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var id = link.getAttribute("href").slice(1);
      if (scrollToSection(id)) event.preventDefault();
    });
  });

  var cartButton = document.getElementById("cartBtn");
  var headerCart = document.getElementById("headerCart");
  var headerOrder = document.getElementById("headerOrder");
  var heroOrder = document.getElementById("heroOrder");
  var closeButton = document.getElementById("close");
  var backdrop = document.getElementById("drawer-backdrop");

  if (cartButton) cartButton.addEventListener("click", openCart);
  if (headerCart) headerCart.addEventListener("click", function (event) { event.preventDefault(); openCart(); });
  if (headerOrder) headerOrder.addEventListener("click", function (event) { event.preventDefault(); openCart(); });
  if (heroOrder) heroOrder.addEventListener("click", function (event) { event.preventDefault(); openCart(); });
  if (closeButton) closeButton.addEventListener("click", closeCart);
  if (backdrop) backdrop.addEventListener("click", closeCart);

  var sendButton = document.getElementById("send");
  if (sendButton) {
    sendButton.addEventListener("click", function () {
      var keys = Object.keys(cart);
      if (!keys.length) {
        window.alert("Sepetiniz boş.");
        return;
      }

      var name = document.getElementById("name");
      var phone = document.getElementById("phone");
      var district = document.getElementById("district");
      var neighborhood = document.getElementById("neighborhood");
      if (!name || !name.value.trim() || !phone || !phone.value.trim() || !district || !district.value || !neighborhood || !neighborhood.value) {
        window.alert("Lütfen ad, telefon, ilçe ve mahalle bilgilerini doldurun.");
        return;
      }

      var total = 0;
      var lines = keys.map(function (index) {
        var item = products[index];
        var quantity = cart[index];
        total += item[3] * quantity;
        return quantity + " x " + item[1] + " - " + money(item[3] * quantity);
      });
      var message = "Merhaba, sipariş vermek istiyorum:\n\n" +
        lines.join("\n") +
        "\n\nToplam: " + money(total) +
        "\nAd: " + name.value.trim() +
        "\nTelefon: " + phone.value.trim() +
        "\nBölge: " + district.value +
        "\nMahalle: " + neighborhood.value;

      window.open("https://wa.me/905527553402?text=" + encodeURIComponent(message), "_blank");
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeCart();
  });

  renderTabs();
  renderGrid();
  renderCart();
}());
