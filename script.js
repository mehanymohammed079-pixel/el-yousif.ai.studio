const WHATSAPP_NUMBER = "201000084124";
const ADSENSE_CLIENT = "ca-pub-3037751975532677";
const ADSENSE_DISPLAY_SLOT = "9298762639";

const PRODUCTS = [
  {
    name: "META WELL Series",
    category: "meta",
    label: "META UPS",
    range: "600VA – 3000VA",
    summary: "أنظمة UPS مناسبة للمكاتب والأجهزة الحساسة والشبكات الصغيرة.",
  },
  {
    name: "META EASY & EASY PRO Series",
    category: "meta",
    label: "META UPS",
    range: "1kVA – 10kVA",
    summary: "أنظمة Online Double Conversion أحادية الطور بقدرة موثوقة واستقرار عالٍ.",
  },
  {
    name: "META POWER DSP & POWER PLUS",
    category: "meta",
    label: "META UPS",
    range: "10kVA – 200kVA",
    summary: "أنظمة ثلاثية الأطوار لمراكز البيانات والمستشفيات والأحمال الصناعية.",
  },
  {
    name: "Delta UPS Superior / DS Plus / DLT",
    category: "delta",
    label: "DELTA Power",
    range: "10kVA – 500kVA",
    summary: "حلول طاقة ثلاثية الأطوار عالية الكفاءة مع إدارة ذكية للبطاريات.",
  },
  {
    name: "Delta Static Transfer Switch (STS)",
    category: "delta",
    label: "DELTA Power",
    range: "16A – 120A",
    summary: "تحويل فوري وآمن بين مصادر الطاقة لضمان عدم انقطاع الأحمال الحرجة.",
  },
  {
    name: "Voltage Stabilizers (AVR)",
    category: "stabilizer",
    label: "Stabilizers",
    range: "Single & 3-Phase",
    summary: "مثبتات جهد لحماية الأجهزة الطبية والصناعية من تذبذب الكهرباء.",
  },
  {
    name: "META VRLA Industrial Batteries",
    category: "battery",
    label: "Batteries",
    range: "12V 7Ah – 200Ah",
    summary: "بطاريات جافة وDeep-Cycle مخصصة لأنظمة UPS والطاقة الاحتياطية.",
  },
  {
    name: "Solar Energy Systems",
    category: "solar",
    label: "Solar Energy",
    range: "On-Grid / Off-Grid / Hybrid",
    summary: "أنظمة طاقة شمسية متكاملة للمنشآت والمصانع والمشاريع التجارية.",
  },
];

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("el_yousif_theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("el_yousif_theme", "light");
    themeToggle.textContent = "🌙";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("el_yousif_theme", "dark");
    themeToggle.textContent = "☀️";
  }
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// AdSense safe initializer + auto-collapse if empty/unfilled
function initAdBox(box) {
  const ins = box.querySelector("ins.adsbygoogle");
  if (!ins || ins.dataset.adInitialized === "true") return;
  ins.dataset.adInitialized = "true";

  const checkStatus = () => {
    const status = ins.getAttribute("data-ad-status");
    if (status === "unfilled") {
      box.classList.add("is-collapsed");
      return true;
    }
    if (status === "filled") {
      box.classList.remove("is-collapsed");
      return true;
    }
    return false;
  };

  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch {
    box.classList.add("is-collapsed");
    return;
  }

  const observer = new MutationObserver(checkStatus);
  observer.observe(ins, { attributes: true, attributeFilter: ["data-ad-status"] });

  setTimeout(() => {
    if (checkStatus()) return;
    const iframe = ins.querySelector("iframe");
    const hasHeight =
      (iframe && iframe.getBoundingClientRect().height > 0) ||
      ins.getBoundingClientRect().height > 20;
    if (!hasHeight) box.classList.add("is-collapsed");
  }, 3500);
}

// Render products with an independent AdSense Display unit after every 2 products
const productsGrid = document.getElementById("productsGrid");
const filterBar = document.getElementById("filterBar");

function renderProducts(category) {
  const items =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === category);

  productsGrid.innerHTML = "";

  items.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product-card";
    const message = encodeURIComponent(
      `مرحباً اليوسف، أريد معرفة تفاصيل وتوافر: ${product.name} (${product.range})`
    );
    card.innerHTML = `
      <div>
        <span class="badge">${product.label}</span>
        <h3>${product.name}</h3>
        <div class="product-meta mono">${product.range}</div>
        <p>${product.summary}</p>
      </div>
      <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${message}" target="_blank" rel="noopener noreferrer" class="btn btn-green btn-sm">
        استفسر عبر واتساب
      </a>
    `;
    productsGrid.appendChild(card);

    if ((index + 1) % 2 === 0 && index < items.length - 1) {
      const adBox = document.createElement("div");
      adBox.className = "ad-box";
      adBox.setAttribute("data-ad-box", "");
      adBox.innerHTML = `
        <p class="ad-label">إعلان</p>
        <ins class="adsbygoogle"
             style="display:block"
             data-ad-client="${ADSENSE_CLIENT}"
             data-ad-slot="${ADSENSE_DISPLAY_SLOT}"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
      `;
      productsGrid.appendChild(adBox);
      initAdBox(adBox);
    }
  });
}

filterBar.addEventListener("click", (event) => {
  const btn = event.target.closest(".filter-btn");
  if (!btn) return;
  filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts(btn.dataset.category);
});

// Copy WhatsApp number
const copyBtn = document.getElementById("copyWhatsAppBtn");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("01000084124");
    copyBtn.textContent = "تم النسخ";
    setTimeout(() => {
      copyBtn.textContent = "نسخ";
    }, 2000);
  } catch {
    copyBtn.textContent = "01000084124";
  }
});

// Client-side WhatsApp form
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const phone = document.getElementById("senderPhone").value.trim();
  const type = document.getElementById("inquiryType").value;
  const details = document.getElementById("inquiryDetails").value.trim();

  const lines = [
    "Hello El Yousif,",
    `Name / Company: ${name}`,
    phone ? `Phone: ${phone}` : null,
    `Inquiry Type: ${type}`,
    `Details: ${details}`,
  ].filter(Boolean);

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  formFeedback.textContent = "تم تجهيز رسالتك، جاري فتح واتساب...";
  window.open(url, "_blank", "noopener,noreferrer");
});

// Initialize static AdSense units and initial products list
document.querySelectorAll("[data-ad-box]").forEach(initAdBox);
renderProducts("all");
