/* ====================================================================
   notify.js — گرفتن لیست اعلان‌ها از گیت‌هاب و ساختن کارت‌ها
   ====================================================================
   اگر بعداً آدرس فایل json عوض شد یا شاخه (branch) دیگه‌ای گذاشتی،
   فقط همین یک خط زیر رو عوض کن، بقیه کد نیازی به تغییر نداره.
*/

const NOTIFY_JSON_URL =
  "https://raw.githubusercontent.com/mahanshang/title_dalg/refs/heads/main/title.json";

const feedEl = document.getElementById("ntf-feed");

function bellIcon(){
  return `
    <svg class="ntf-bell" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 10a5 5 0 0 1 10 0c0 4 1.5 5.5 1.5 5.5h-13S7 14 7 10Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M10.3 18.5a1.9 1.9 0 0 0 3.4 0" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    </svg>
  `;
}

function cardMarkup(item, index){
  const title = item.title || "بدون عنوان";
  const text  = item.text || "";
  return `
    <article class="ntf-card" style="animation-delay:${index * 60}ms">
      <div class="ntf-card-head">
        <h3>${title}</h3>
        ${bellIcon()}
      </div>
      <p>${text}</p>
    </article>
  `;
}

async function loadNotifications(){
  try{
    const res = await fetch(NOTIFY_JSON_URL, { cache: "no-store" });
    if(!res.ok) throw new Error("HTTP " + res.status);

    const data = await res.json();

    if(!Array.isArray(data) || data.length === 0){
      feedEl.innerHTML = `<div class="ntf-empty">فعلاً اعلانی وجود نداره</div>`;
      return;
    }

    // جدیدترین اعلان بالای لیست نمایش داده میشه
    feedEl.innerHTML = data
      .slice()
      .reverse()
      .map(cardMarkup)
      .join("");

  }catch(err){
    console.error("خطا در دریافت اعلان‌ها:", err);
    feedEl.innerHTML = `
      <div class="ntf-error">
        اعلان‌ها لود نشدن. اتصال اینترنت یا آدرس فایل json را بررسی کن.<br>
        <span style="opacity:.7">${err.message}</span>
      </div>
    `;
  }
}

loadNotifications();