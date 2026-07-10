/*
  ====================================================================
  app.js  —  موتور صفحه‌ی دالگ اسکول
  ====================================================================
  این فایل رو لازم نیست تغییر بدی. کارش خوندن آرایه‌ی SECTIONS از
  config.js و ساختن کارت‌ها/آیکون‌ها روی صفحه‌ست. برای اضافه کردن
  بخش جدید فقط سراغ config.js برو.
  ====================================================================
*/

function iconMarkup(item) {
  // اگر تصویر آیکون پیدا نشد، به‌جاش ایموجی نمایش داده می‌شه
  return `
    <img src="${item.icon}" alt="${item.title}" class="icon-img"
         onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'icon-emoji',textContent:'${item.emoji || "🔸"}'}))">
  `;
}

function bigCardMarkup(item) {
  return `
    <a class="card" data-id="${item.id}" href="${item.link}" target="${item.target || "_self"}">
      <div class="card-icon">${iconMarkup(item)}</div>
      <div class="card-text">
        <h3>${item.title}</h3>
        <p>${item.subtitle || ""}</p>
      </div>
    </a>
  `;
}

function gridItemMarkup(item) {
  return `
    <a class="grid-item" data-id="${item.id}" href="${item.link}" target="${item.target || "_self"}">
      <div class="grid-icon">${iconMarkup(item)}</div>
      <p>${item.title}</p>
    </a>
  `;
}

function render() {
  const mainCards   = document.querySelector('[data-section="cards-main"]');
  const gridMain    = document.querySelector('[data-section="grid-main"]');
  const socialCards = document.querySelector('[data-section="cards-social"]');

  const cardsMainHTML   = [];
  const gridHTML        = [];
  const cardsSocialHTML = [];

  SECTIONS.forEach((item) => {
    if (item.group === "cards-main")   cardsMainHTML.push(bigCardMarkup(item));
    if (item.group === "grid-main")    gridHTML.push(gridItemMarkup(item));
    if (item.group === "cards-social") cardsSocialHTML.push(bigCardMarkup(item));
  });

  if (mainCards)   mainCards.innerHTML   = `<div class="cards">${cardsMainHTML.join("")}</div>`;
  if (gridMain)    gridMain.innerHTML    = `<div class="grid">${gridHTML.join("")}</div>`;
  if (socialCards) socialCards.innerHTML = `<div class="cards">${cardsSocialHTML.join("")}</div>`;
}

// اگر بخش لینک واقعی نداشت (یعنی "#") به‌جای رفتن به صفحه‌ی خالی
// می‌تونی اینجا رفتار دلخواه (مثلا نمایش پیام) تعریف کنی.
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-id]");
  if (!link) return;
  if (link.getAttribute("href") === "#") {
    e.preventDefault();
    const content = document.getElementById("content");
    content.innerHTML = `<div class="placeholder-msg">لینک بخش «${link.querySelector("h3,p")?.textContent || ""}» هنوز تنظیم نشده. آدرس آن را در فایل config.js وارد کن.</div>`;
    content.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

document.getElementById("viewBtn")?.addEventListener("click", () => {
  alert("این دکمه رو می‌تونی به هر لینک یا عملکردی که میخوای وصل کنی.");
});

render();