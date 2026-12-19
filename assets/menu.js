var P=[
["Pilavlar","Tavuklu Pilav","Tavuklu nohutlu taze pilav",130,"assets/customer/chicken-rice.webp"],
["Pilavlar","1.5 Porsiyon Tavuklu Pilav","Nohutlu tavuklu pilav",150,"assets/customer/pilav-tabaği.jpg"],
["Pilavlar","Duble Porsiyon Pilav","Büyük porsiyon tavuklu pilav",200,"assets/customer/pilav-tabaği.jpg"],
["Yemekler","Taş Kebabı","Taş fırın kıvamında kebap",120,"assets/customer/tas-kebabi.jpg"],
["Yemekler","Ciğer","Mevsim yanında ciğer",120,"assets/customer/ciger.jpg"],
["Yemekler","Kavurma","Kavurma porsiyon",120,"assets/customer/kavurma.jpg"],
["Yemekler","Tavuk Suyu Çorba","Günün sıcak çorbası",120,"assets/customer/chicken-soup.png"],
["Yemekler","Mercimek Çorbası","Kırmızı mercimek çorbası",120,"assets/customer/lentil-soup.png"],
["Yemekler","Kuru Fasulye","Ev yapımı kuru fasulye",120,"assets/customer/white-beans.png"],
["Kahvaltılar","Karışık Tost","Karışık tost",40,"assets/customer/karışık-tost.jpg"],
["Kahvaltılar","Sucuklu Tost","Sucuklu tost",40,"assets/customer/sucuklu-tost.jpg"],
["Kahvaltılar","Kaşarlı Tost","Kaşarlı tost",40,"assets/customer/kasarlı-tost.jpg"],
["Börekler","1 Kg Börek","1 kilogram günlük börek",150,"assets/customer/borek.jpg"],
["Börekler","1 Kg Sütlü Börek","Porsiyon veya kiloluk sütlü börek",150,"assets/customer/sutlu-borek.jpg"],
["Börekler","Peynirli Börek","Peynirli börek",150,"assets/customer/borek.jpg"],
["Börekler","Patatesli Börek","Patatesli börek",150,"assets/customer/patatesli-borek.jpg"],
["Börekler","Küt Börek","Adet küt börek",15,"assets/customer/kut-borek.jpg"],
["Börekler","Poğaça Çeşitleri","Günlük poğaça çeşitleri",25,"assets/customer/pogaca.jpg"],
["Börekler","Dereotlu Poğaça","Dereotlu poğaça",30,"assets/customer/dereotlu-pogaca.jpg"],
["Börekler","Açma Çeşitleri","Günlük açma",25,"assets/customer/acma.jpg"],
["Börekler","Simit","Adet çıtır simit",25,"assets/customer/simit.jpg"],
["İçecekler","Çay","Demleme çay",25,"assets/customer/cay.jpg"],
["İçecekler","Türk Kahvesi","Türk kahvesi",50,"assets/customer/turk-kahvesi.jpg"],
["İçecekler","Nescafe","Nescafe",50,"assets/customer/nescafe.jpg"],
["İçecekler","Su","Pet şişe su",10,"assets/customer/su.jpg"],
["İçecekler","Ayran","Ayran",20,"assets/customer/ayran.jpg"],
["İçecekler","Şişe Meşrubatlar","Şişe meşrubat",80,"assets/customer/sise-mesrubat.jpg"],
["İçecekler","Şişe Ayran","Şişe ayran",40,"assets/customer/sise-ayran.jpg"],
["İçecekler","Kutu Ayran","Kutu ayran",50,"assets/customer/kutu-ayran.jpg"],
["İçecekler","Sade Soda","Sade soda",30,"assets/customer/sade-soda.jpg"]
];
var cat="Tümü";
function money(n){return n.toLocaleString("tr-TR")+" ₺"}
function tabs(){var el=document.getElementById("tabs");if(el)el.innerHTML=""}
function cart(){try{return JSON.parse(localStorage.getItem("atakentCart")||"{}")}catch(e){return{}}}
function saveCart(c){localStorage.setItem("atakentCart",JSON.stringify(c));var n=0;Object.keys(c).forEach(function(k){n+=c[k]});var el=document.getElementById("cartCount");if(el)el.textContent=n}
function grid(){document.getElementById("grid").innerHTML=P.map(function(x,i){if(cat!="Tümü"&&x[0]!=cat)return"";return'<article class="card"><div class="photo"><img src="'+x[4]+'" alt="'+x[1]+'" loading="lazy"></div><div class="info"><h3>'+x[1]+'</h3><p>'+x[2]+'</p><div class="row"><span class="price">'+money(x[3])+'</span><button class="add" data-add="'+i+'" aria-label="'+x[1]+' sepete ekle">+</button></div></div></article>'}).join("")}
document.addEventListener("click",function(e){if(e.target.dataset.cat){cat=e.target.dataset.cat;tabs();grid()}if(e.target.dataset.add){var c=cart(),i=e.target.dataset.add;c[i]=(c[i]||0)+1;saveCart(c);var old=e.target.textContent;e.target.textContent="✓";setTimeout(function(){e.target.textContent=old},500)}});
tabs();grid();saveCart(cart());
