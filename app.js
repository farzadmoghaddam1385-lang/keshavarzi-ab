/* ==========================================================================
   مدیریت نوار ناوبری و منوی واکنش‌گرا (همبرگری موبایل و اکتیو داینامیک)
   ========================================================================== */
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileMenuClose = document.getElementById("mobileMenuClose");
const navMenuWrapper = document.getElementById("navMenuWrapper");
const navBackdrop = document.getElementById("navBackdrop");
const allNavLinks = document.querySelectorAll(".nav-link");

function toggleMobileNav(isOpen) {
  if (navMenuWrapper && navBackdrop) {
    navMenuWrapper.classList.toggle("open", isOpen);
    navBackdrop.classList.toggle("show", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
    
    if (mobileMenuToggle) {
      mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    }
  }
}

if (mobileMenuToggle) {
  mobileMenuToggle.setAttribute("aria-expanded", "false");
  mobileMenuToggle.addEventListener("click", () => toggleMobileNav(true));
}

if (mobileMenuClose) {
  mobileMenuClose.addEventListener("click", () => toggleMobileNav(false));
}

if (navBackdrop) {
  navBackdrop.addEventListener("click", () => toggleMobileNav(false));
}

// تابع فعال‌سازی آیتم انتخابی نویگیشن
function setActiveNavLink(targetLink) {
  if (!targetLink) return;
  allNavLinks.forEach(link => {
    const isActive = link === targetLink;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// هماهنگ‌سازی منوی فعال با آدرس صفحه جاری
function syncActiveNavWithURL() {
  const currentPath = window.location.pathname.replace(/\/index\.html$/i, "/").replace(/\/+$/, "") || "/";
  let matchedLink = null;

  allNavLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) return;

    try {
      const url = new URL(href, window.location.href);
      const linkPath = url.pathname.replace(/\/index\.html$/i, "/").replace(/\/+$/, "") || "/";
      if (url.origin === window.location.origin && linkPath === currentPath) {
        matchedLink = link;
      }
    } catch (e) {}
  });

  if (matchedLink) {
    setActiveNavLink(matchedLink);
  }
}

allNavLinks.forEach(link => {
  link.addEventListener("click", () => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) {
      setActiveNavLink(link);
    }
    toggleMobileNav(false);
  });
});

/* ==========================================================================
   داده‌های محصولات و منطق فروشگاه کشت‌یار
   ========================================================================== */
const productsData = [
  {
    id: 1,
    name: "نوار تیپ بغل‌دوخت ۱۰۰۰ متری",
    category: "irrigation",
    categoryName: "آبیاری قطره‌ای",
    price: 680000,
    icon: "fa-ring",
    sku: "TAPE-1000-10",
    summary: "فاصله قطره‌چکان ۱۰ و ۲۰ سانتی‌متر با آبدهی یکنواخت و ضد رسوب",
    specs: {
      "طول کلاف": "۱۰۰۰ متر",
      "ضخامت": "۱۷۵ میکرون",
      "آبدهی": "۲ تا ۳ لیتر در ساعت",
      "فشار کاری": "۱ اتمسفر"
    }
  },
  {
    id: 2,
    name: "لوله پلی‌اتیلن سایز ۶۳ میلیمتر (PE100)",
    category: "pipes",
    categoryName: "لوله و اتصالات",
    price: 48000,
    icon: "fa-grip-lines",
    sku: "PIPE-PE100-63",
    summary: "مقاوم در برابر فشار ۱۰ بار، دارای تأییدیه جهاد کشاورزی",
    specs: {
      "سایز اسمی": "۲ اینچ (۶۳ میلیمتر)",
      "گرید مواد": "PE100 استاندارد",
      "فشار تحمل": "۱۰ بار (PN10)",
      "نوع بسته‌بندی": "کلاف ۱۰۰ متری"
    }
  },
  {
    id: 3,
    name: "الکتروپمپ شناور ۴ اینچ طبقاتی",
    category: "pumps",
    categoryName: "پمپ و الکتروموتور",
    price: 18500000,
    icon: "fa-gears",
    sku: "PUMP-SUB-4INCH",
    summary: "مخصوص چاه‌های عمیق کشاورزی، پروانه استیل ضد زنگ و سیم‌پیچ مس",
    specs: {
      "توان موتور": "۵.۵ کیلووات (۷.۵ اسب)",
      "حداکثر ارتفاع (هد)": "۸۵ متر",
      "حداکثر دبی": "۲۴ مترمکعب در ساعت",
      "ولتاژ": "۳۸۰ ولت سه فاز"
    }
  },
  {
    id: 4,
    name: "ایستگاه فیلتر دیسکی دوبل ۳ اینچ",
    category: "filtration",
    categoryName: "فیلتراسیون",
    price: 4900000,
    icon: "fa-filter",
    sku: "FLT-DISK-3IN",
    summary: "جداسازی ذرات معلق، جلبک و ماسه ریز جهت محافظت از خطوط قطره‌ای",
    specs: {
      "سایز ورودی/خروجی": "۳ اینچ فلنجی",
      "درجه مش": "۱۳۰ میکرون",
      "حداکثر آبدهی": "۴۰ مترمکعب در ساعت",
      "جنس بدنه": "پلی‌آمید تقویت شده"
    }
  },
  {
    id: 5,
    name: "قطره‌چکان دبی ثابت (PC) نتافیم",
    category: "irrigation",
    categoryName: "آبیاری قطره‌ای",
    price: 7500,
    icon: "fa-droplet",
    sku: "DRP-NET-4L",
    summary: "خودشوینده، آبدهی ۴ لیتر در ساعت حتی در زمین‌های شیب‌دار",
    specs: {
      "دبی خروجی": "۴ لیتر بر ساعت",
      "مکانیزم": "جبران‌کننده فشار (Pressure Compensating)",
      "محدوده فشار": "۰.۵ الی ۴ بار"
    }
  },
  {
    id: 6,
    name: "رابط پلی‌اتیلن پیچی سایز ۶۳ به ۵۰",
    category: "pipes",
    categoryName: "لوله و اتصالات",
    price: 85000,
    icon: "fa-wrench",
    sku: "CONN-63-50",
    summary: "نصب سریع بدون نیاز به چسب یا ابزار خاص، آب‌بندی با اورینگ دوبل",
    specs: {
      "نوع اتصال": "پیچی (Compression)",
      "سایز": "۶۳×۵۰ میلیمتر",
      "فشار اسمی": "۱۶ بار"
    }
  }
];

const STORAGE_KEY = "keshtyar_cart";

let currentCategory = "all";
let searchQuery = "";
let currentSort = "default";
let currentStep = 1;
let discountPercent = 0;
let cart = loadCart();

const productsGrid = document.getElementById("productsGrid");
const resultsInfo = document.getElementById("resultsInfo");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");

const cartBtn = document.getElementById("cartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartCount = document.getElementById("cartCount");
const cartItemsList = document.getElementById("cartItemsList");
const cartTotalPrice = document.getElementById("cartTotalPrice");

const step1Content = document.getElementById("step1Content");
const step2Content = document.getElementById("step2Content");
const step3Content = document.getElementById("step3Content");

const stepIndicator1 = document.getElementById("stepIndicator1");
const stepIndicator2 = document.getElementById("stepIndicator2");
const stepIndicator3 = document.getElementById("stepIndicator3");

const goToStep2Btn = document.getElementById("goToStep2Btn");
const backToStep1Btn = document.getElementById("backToStep1Btn");
const goToStep3Btn = document.getElementById("goToStep3Btn");
const backToStep2Btn = document.getElementById("backToStep2Btn");
const finalPayBtn = document.getElementById("finalPayBtn");

const shippingForm = document.getElementById("shippingForm");
const shippingMethodInputs = document.querySelectorAll('input[name="shippingMethod"]');

const receiverName = document.getElementById("receiverName");
const receiverPhone = document.getElementById("receiverPhone");
const receiverState = document.getElementById("receiverState");
const receiverCity = document.getElementById("receiverCity");
const receiverAddress = document.getElementById("receiverAddress");
const receiverPostal = document.getElementById("receiverPostal");

const applyCouponBtn = document.getElementById("applyCouponBtn");
const couponInput = document.getElementById("couponInput");
const couponMessage = document.getElementById("couponMessage");

const modalOverlay = document.getElementById("modalOverlay");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalContent = document.getElementById("modalContent");

function loadCart() {
  try {
    const storedCart = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(storedCart)) return [];
    return storedCart
      .filter(item => item && Number.isInteger(item.id) && Number(item.qty) > 0)
      .map(item => ({
        ...item,
        qty: Math.max(1, Math.floor(Number(item.qty)))
      }));
  } catch (error) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function formatToman(amount) {
  const safeAmount = Math.round(Number(amount) || 0);
  return `${safeAmount.toLocaleString("fa-IR")} تومان`;
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getSelectedShippingMethod() {
  return document.querySelector('input[name="shippingMethod"]:checked');
}

function updateShippingCards() {
  document.querySelectorAll(".shipping-method-card").forEach(card => {
    const input = card.querySelector('input[name="shippingMethod"]');
    card.classList.toggle("selected", Boolean(input && input.checked));
  });
}

function renderProducts() {
  if (!productsGrid) return;

  let filteredProducts = productsData.filter(item => {
    const matchesCategory = currentCategory === "all" || item.category === currentCategory;
    const searchableText = `${item.name} ${item.summary} ${item.sku}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (currentSort === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (resultsInfo) {
    resultsInfo.textContent = `نمایش ${filteredProducts.length.toLocaleString("fa-IR")} قلم کالای تخصصی`;
  }

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 50px 0; color: #94a3b8;">
        <i class="fa-solid fa-box-open" style="font-size: 3rem; margin-bottom: 12px;"></i>
        <p>موردی متناسب با جستجوی شما یافت نشد.</p>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filteredProducts.map(item => `
    <article class="product-card">
      <div class="product-thumb">
        <span class="product-tag">${item.categoryName}</span>
        <i class="fa-solid ${item.icon}"></i>
      </div>
      <div class="product-info">
        <h3 onclick="openProductModal(${item.id})">${item.name}</h3>
        <p>${item.summary}</p>
        <div class="product-meta">
          <div class="price">${formatToman(item.price)}</div>
          <div class="card-actions">
            <button class="btn-icon" type="button" onclick="openProductModal(${item.id})" title="مشخصات فنی" aria-label="مشخصات فنی ${item.name}">
              <i class="fa-solid fa-eye"></i>
            </button>
            <button class="btn-icon" type="button" onclick="addToCart(${item.id})" title="افزودن به سبد" aria-label="افزودن ${item.name} به سبد خرید">
              <i class="fa-solid fa-cart-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

window.addToCart = function addToCart(productId) {
  const product = productsData.find(item => item.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  discountPercent = 0;
  resetCouponFeedback();
  saveCart();
  updateCartUI();
  setStep(1);
  toggleCart(true);
};

function updateCartUI() {
  const totalCount = cart.reduce((count, item) => count + item.qty, 0);
  if (cartCount) {
    cartCount.textContent = totalCount.toLocaleString("fa-IR");
  }

  if (goToStep2Btn) {
    goToStep2Btn.disabled = cart.length === 0;
  }

  if (!cartItemsList) return;

  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <p class="empty-cart">
        <i class="fa-solid fa-basket-shopping"></i><br>
        سبد خرید شما در حال حاضر خالی است.
      </p>
    `;
    if (cartTotalPrice) cartTotalPrice.textContent = "۰ تومان";
    return;
  }

  cartItemsList.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">
          ${formatToman(item.price)} × ${item.qty.toLocaleString("fa-IR")}
        </div>
        <div class="qty-control">
          <button class="qty-btn" type="button" onclick="changeQty(${item.id}, -1)" aria-label="کاهش تعداد ${item.name}">−</button>
          <span>${item.qty.toLocaleString("fa-IR")}</span>
          <button class="qty-btn" type="button" onclick="changeQty(${item.id}, 1)" aria-label="افزایش تعداد ${item.name}">+</button>
        </div>
      </div>
      <button class="close-btn" type="button" onclick="removeFromCart(${item.id})" title="حذف" aria-label="حذف ${item.name} از سبد خرید">&times;</button>
    </div>
  `).join("");

  if (cartTotalPrice) {
    cartTotalPrice.textContent = formatToman(getCartTotal());
  }

  if (currentStep === 3) {
    updateInvoiceSummary();
  }
}

window.changeQty = function changeQty(id, delta) {
  const item = cart.find(cartItem => cartItem.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(cartItem => cartItem.id !== id);
  }

  discountPercent = 0;
  resetCouponFeedback();
  saveCart();
  updateCartUI();

  if (cart.length === 0) {
    setStep(1);
  }
};

window.removeFromCart = function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  discountPercent = 0;
  resetCouponFeedback();
  saveCart();
  updateCartUI();

  if (cart.length === 0) {
    setStep(1);
  }
};

function toggleCart(isOpen) {
  if (cartDrawer && cartOverlay) {
    cartDrawer.classList.toggle("active", isOpen);
    cartOverlay.classList.toggle("active", isOpen);
    document.body.classList.toggle("drawer-open", isOpen);
    cartDrawer.setAttribute("aria-hidden", String(!isOpen));
  }
}

function setStep(step) {
  if (step < 1 || step > 3) return;

  if (step > 1 && cart.length === 0) {
    currentStep = 1;
  } else {
    currentStep = step;
  }

  if (stepIndicator1) stepIndicator1.classList.toggle("active", currentStep === 1);
  if (stepIndicator2) stepIndicator2.classList.toggle("active", currentStep === 2);
  if (stepIndicator3) stepIndicator3.classList.toggle("active", currentStep === 3);

  if (step1Content) step1Content.classList.toggle("active", currentStep === 1);
  if (step2Content) step2Content.classList.toggle("active", currentStep === 2);
  if (step3Content) step3Content.classList.toggle("active", currentStep === 3);

  if (currentStep === 3) {
    updateInvoiceSummary();
  }
}

function updateInvoiceSummary() {
  const invoiceName = document.getElementById("invoiceName");
  if (!invoiceName) return;

  const selectedShipping = getSelectedShippingMethod();
  const state = receiverState ? receiverState.value.trim() : "";
  const city = receiverCity ? receiverCity.value.trim() : "";
  const address = receiverAddress ? receiverAddress.value.trim() : "";
  const postal = receiverPostal ? receiverPostal.value.trim() : "";

  invoiceName.textContent = (receiverName && receiverName.value.trim()) || "-";

  const invoicePhone = document.getElementById("invoicePhone");
  if (invoicePhone) {
    invoicePhone.textContent = (receiverPhone && receiverPhone.value.trim()) || "-";
  }

  const addressParts = [state, city, address].filter(Boolean);
  const fullAddress = addressParts.length ? addressParts.join("، ") : "-";
  const postalText = postal ? `، کد پستی: ${postal}` : "";

  const invoiceAddress = document.getElementById("invoiceAddress");
  if (invoiceAddress) {
    invoiceAddress.textContent = `${fullAddress}${postalText}`;
  }

  const invoiceShippingMethod = document.getElementById("invoiceShippingMethod");
  if (invoiceShippingMethod) {
    invoiceShippingMethod.textContent = selectedShipping?.dataset.title || "-";
  }

  const invoiceDeliveryTime = document.getElementById("invoiceDeliveryTime");
  if (invoiceDeliveryTime) {
    invoiceDeliveryTime.textContent = selectedShipping?.dataset.delivery || "-";
  }

  const itemsTotal = getCartTotal();
  const invoiceItemsTotal = document.getElementById("invoiceItemsTotal");
  if (invoiceItemsTotal) {
    invoiceItemsTotal.textContent = formatToman(itemsTotal);
  }

  const invoiceItemsPreview = document.getElementById("invoiceItemsPreview");
  if (invoiceItemsPreview) {
    invoiceItemsPreview.innerHTML = cart.map(item => `
      <div class="invoice-item-line">
        <span>${item.name} × ${item.qty.toLocaleString("fa-IR")}</span>
        <strong>${formatToman(item.price * item.qty)}</strong>
      </div>
    `).join("");
  }

  const discountRow = document.getElementById("discountRow");
  const discountValue = Math.round(itemsTotal * discountPercent / 100);
  const finalTotal = Math.max(0, itemsTotal - discountValue);

  if (discountRow) {
    if (discountPercent > 0) {
      discountRow.style.display = "flex";
      const invoiceDiscount = document.getElementById("invoiceDiscount");
      if (invoiceDiscount) invoiceDiscount.textContent = `−${formatToman(discountValue)}`;
    } else {
      discountRow.style.display = "none";
    }
  }

  const invoiceFinalTotal = document.getElementById("invoiceFinalTotal");
  if (invoiceFinalTotal) {
    invoiceFinalTotal.textContent = formatToman(finalTotal);
  }
}

function clearFieldErrors() {
  [
    receiverName,
    receiverPhone,
    receiverState,
    receiverCity,
    receiverAddress,
    receiverPostal
  ].forEach(field => {
    if (field) field.classList.remove("input-error");
  });
}

function validateShippingForm() {
  clearFieldErrors();

  const requiredFields = [
    receiverName,
    receiverPhone,
    receiverState,
    receiverCity,
    receiverAddress
  ].filter(Boolean);

  const firstEmptyField = requiredFields.find(field => !field.value.trim());

  if (firstEmptyField) {
    firstEmptyField.classList.add("input-error");
    firstEmptyField.focus();
    alert("لطفاً تمامی فیلدهای ستاره‌دار مشخصات گیرنده را تکمیل کنید.");
    return false;
  }

  if (receiverPhone) {
    const normalizedPhone = receiverPhone.value.trim()
      .replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
      .replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));

    if (!/^09\d{9}$/.test(normalizedPhone)) {
      receiverPhone.classList.add("input-error");
      receiverPhone.focus();
      alert("لطفاً یک شماره موبایل معتبر ۱۱ رقمی با 09 وارد کنید.");
      return false;
    }
    receiverPhone.value = normalizedPhone;
  }

  if (receiverPostal) {
    const postalCode = receiverPostal.value.trim()
      .replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
      .replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));

    if (postalCode && !/^\d{10}$/.test(postalCode)) {
      receiverPostal.classList.add("input-error");
      receiverPostal.focus();
      alert("کد پستی باید دقیقاً ۱۰ رقم باشد.");
      return false;
    }
    receiverPostal.value = postalCode;
  }

  if (!getSelectedShippingMethod()) {
    alert("لطفاً یکی از روش‌های ارسال را انتخاب کنید.");
    return false;
  }

  return true;
}

function resetCouponFeedback() {
  if (couponMessage) {
    couponMessage.textContent = "";
    couponMessage.style.color = "";
  }
  if (couponInput) {
    couponInput.value = "";
  }
}

if (goToStep2Btn) {
  goToStep2Btn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("سبد خرید شما خالی است. ابتدا کالایی به سبد اضافه کنید.");
      return;
    }
    setStep(2);
  });
}

if (backToStep1Btn) {
  backToStep1Btn.addEventListener("click", () => setStep(1));
}

if (goToStep3Btn) {
  goToStep3Btn.addEventListener("click", () => {
    if (!validateShippingForm()) return;
    setStep(3);
  });
}

if (backToStep2Btn) {
  backToStep2Btn.addEventListener("click", () => setStep(2));
}

if (shippingForm) {
  shippingForm.addEventListener("submit", event => {
    event.preventDefault();
  });
}

shippingMethodInputs.forEach(input => {
  input.addEventListener("change", () => {
    updateShippingCards();
    if (currentStep === 3) {
      updateInvoiceSummary();
    }
  });
});

[
  receiverName,
  receiverPhone,
  receiverState,
  receiverCity,
  receiverAddress,
  receiverPostal
].forEach(field => {
  if (field) {
    field.addEventListener("input", () => {
      field.classList.remove("input-error");
    });
  }
});

if (applyCouponBtn) {
  applyCouponBtn.addEventListener("click", () => {
    if (!couponInput) return;
    const code = couponInput.value.trim().toUpperCase();

    if (code === "KESHT1403" || code === "BEHROUZ") {
      discountPercent = 10;
      if (couponMessage) {
        couponMessage.style.color = "var(--primary)";
        couponMessage.textContent = "کد تخفیف ۱۰ درصدی با موفقیت اعمال شد.";
      }
      updateInvoiceSummary();
      return;
    }

    discountPercent = 0;
    if (couponMessage) {
      couponMessage.style.color = "#dc2626";
      couponMessage.textContent = code ? "کد تخفیف واردشده معتبر نیست." : "لطفاً کد تخفیف را وارد کنید.";
    }
    updateInvoiceSummary();
  });
}

if (couponInput) {
  couponInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (applyCouponBtn) applyCouponBtn.click();
    }
  });
}

if (finalPayBtn) {
  finalPayBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("سبد خرید شما خالی است.");
      setStep(1);
      return;
    }

    if (!validateShippingForm()) {
      setStep(2);
      return;
    }

    const selectedShipping = getSelectedShippingMethod();
    const shippingTitle = selectedShipping ? selectedShipping.dataset.title : "پیش‌فرض";

    alert(
      `سفارش شما با روش ارسال «${shippingTitle} - پس‌کرایه» ثبت شد.\n` +
      "در حال هدایت به درگاه پرداخت..."
    );

    cart = [];
    discountPercent = 0;
    saveCart();
    updateCartUI();
    resetCouponFeedback();
    if (shippingForm) shippingForm.reset();
    updateShippingCards();
    setStep(1);
    toggleCart(false);
  });
}

window.openProductModal = function openProductModal(id) {
  const product = productsData.find(item => item.id === id);
  if (!product || !modalContent || !modalOverlay) return;

  const specsList = Object.entries(product.specs).map(([key, value]) => `
    <li style="display:flex; justify-content:space-between; gap:12px; padding:8px 0; border-bottom:1px dashed #e2e8f0;">
      <span style="color:#64748b;">${key}:</span>
      <strong style="text-align:left;">${value}</strong>
    </li>
  `).join("");

  modalContent.innerHTML = `
    <h2 style="margin-bottom:8px; padding-left:30px; font-size:1.3rem;">
      ${product.name}
    </h2>
    <span style="font-size:0.85rem; color:#15803d; font-weight:700;">
      شناسه فنی: ${product.sku}
    </span>
    <p style="margin:14px 0; color:#475569;">${product.summary}</p>
    <h4 style="margin:16px 0 8px;">جدول مشخصات مهندسی:</h4>
    <ul style="list-style:none; margin-bottom:20px;">
      ${specsList}
    </ul>
    <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
      <span style="font-size:1.2rem; font-weight:800; color:#15803d;">
        ${formatToman(product.price)}
      </span>
      <button class="btn btn-primary" type="button" onclick="addToCart(${product.id}); closeModal();">
        افزودن به سبد سفارش
      </button>
    </div>
  `;

  modalOverlay.classList.add("active");
};

window.closeModal = function closeModal() {
  if (modalOverlay) {
    modalOverlay.classList.remove("active");
  }
};

if (searchInput) {
  searchInput.addEventListener("input", event => {
    searchQuery = event.target.value.trim();
    renderProducts();
  });
}

if (categoryFilter) {
  categoryFilter.addEventListener("click", event => {
    const categoryItem = event.target.closest("li[data-cat]");
    if (!categoryItem) return;
    categoryFilter.querySelectorAll("li").forEach(item => item.classList.remove("active"));
    categoryItem.classList.add("active");
    currentCategory = categoryItem.dataset.cat;
    renderProducts();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", event => {
    currentSort = event.target.value;
    renderProducts();
  });
}

if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    setStep(1);
    toggleCart(true);
  });
}

if (closeCartBtn) {
  closeCartBtn.addEventListener("click", () => toggleCart(false));
}

if (cartOverlay) {
  cartOverlay.addEventListener("click", () => toggleCart(false));
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", window.closeModal);
}

if (modalOverlay) {
  modalOverlay.addEventListener("click", event => {
    if (event.target === modalOverlay) {
      window.closeModal();
    }
  });
}

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  if (modalOverlay && modalOverlay.classList.contains("active")) {
    window.closeModal();
  } else if (cartDrawer && cartDrawer.classList.contains("active")) {
    toggleCart(false);
  } else if (navMenuWrapper && navMenuWrapper.classList.contains("open")) {
    toggleMobileNav(false);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  syncActiveNavWithURL();
  if (productsGrid) {
    renderProducts();
  }
  updateCartUI();
  updateShippingCards();
  setStep(1);
  if (cartDrawer) {
    cartDrawer.setAttribute("aria-hidden", "true");
  }
});

/* =========================================================
   بخش احراز هویت و ارسال پیامک ورود
   ========================================================= */
function sendAuthCode() {
  const phoneInput = document.getElementById("userPhone");
  if (!phoneInput) return;

  const phone = phoneInput.value.trim();

  // بررسی صحت فرمت شماره موبایل ایران (شروع با 09 و ۱۱ رقم)
  const iranPhoneRegex = /^09[0-9]{9}$/;
  if (!iranPhoneRegex.test(phone)) {
    alert("لطفاً یک شماره موبایل معتبر ۱۱ رقمی (مثال: 09123456789) وارد کنید.");
    phoneInput.focus();
    return;
  }

  // نمایش پیام موقت (تا زمان اتصال به سرور و وب‌سرویس)
  alert("کد تأیید ورود به شماره " + phone + " پیامک شد.");
}

// ارسال با زدن کلید اینتر در صفحه ورود
document.addEventListener("DOMContentLoaded", () => {
  const phoneInput = document.getElementById("userPhone");
  if (phoneInput) {
    phoneInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendAuthCode();
      }
    });
  }
});

/* =========================================================
   بخش پیگیری سفارش و استعلام بارنامه
   ========================================================= */
function checkTrackingStatus() {
  const inputEl = document.getElementById("trackingInput");
  const resBox = document.getElementById("trackingResult");
  const msg = document.getElementById("trackingMessage");

  if (!inputEl) return;
  const code = inputEl.value.trim();

  if (!code) {
    alert("لطفاً شماره پیگیری یا بارنامه را وارد کنید.");
    inputEl.focus();
    return;
  }

  if (resBox && msg) {
    resBox.style.display = "block";
    msg.innerHTML = `سفارش یا بارنامه با شماره <strong>${code}</strong> ثبت شده است.<br>وضعیت: تحویل شرکت باربری گردیده و در مسیر انتقال به مقصد پروژه می‌باشد.`;
  }
}

// گوش دادن به کلید اینتر در اینپوت پیگیری سفارش
document.addEventListener("DOMContentLoaded", () => {
  const trackingInput = document.getElementById("trackingInput");
  if (trackingInput) {
    trackingInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        checkTrackingStatus();
      }
    });
  }
});

/* ==========================================================================
   بخش‌های تکمیلی صفحه اصلی (تایمر معکوس شگفت‌انگیز و فیلتر کارتی)
   ========================================================================== */

// تابع فیلتر سریع از طریق کارت‌های دسته‌بندی جدید صفحه اصلی
window.filterByCategoryFromCard = function(categoryKey) {
  const catalogEl = document.getElementById("catalog");
  const targetCategoryLi = document.querySelector(`#categoryFilter li[data-cat="${categoryKey}"]`);
  
  if (targetCategoryLi) {
    targetCategoryLi.click();
  }

  if (catalogEl) {
    catalogEl.scrollIntoView({ behavior: "smooth" });
  }
};

// تایمر معکوس زنده فروش ویژه (Countdown Timer)
function initSpecialDealsCountdown() {
  const hoursEl = document.getElementById("timerHours");
  const minsEl = document.getElementById("timerMinutes");
  const secsEl = document.getElementById("timerSeconds");

  if (!hoursEl || !minsEl || !secsEl) return;

  // تنظیم زمان مهلت (مثلاً ۸ ساعت و ۴۵ دقیقه از زمان لود)
  let totalSeconds = (8 * 3600) + (45 * 60) + 20;

  function updateTimerDisplay() {
    if (totalSeconds <= 0) {
      totalSeconds = 12 * 3600; // ریست روزانه خودکار
    }

    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    hoursEl.textContent = String(h).padStart(2, "0").replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
    minsEl.textContent = String(m).padStart(2, "0").replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
    secsEl.textContent = String(s).padStart(2, "0").replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);

    totalSeconds--;
  }

  updateTimerDisplay();
  setInterval(updateTimerDisplay, 1000);
}

/* ==========================================================================
   مدیریت اسلایدر فروش ویژه (Desktop Carousel Buttons & Drag to Scroll)
   ========================================================================== */
function initDealsSlider() {
  const track = document.getElementById("dealsSliderTrack");
  const btnLeft = document.getElementById("dealsSlideLeft");
  const btnRight = document.getElementById("dealsSlideRight");

  if (!track) return;

  // گام جابه‌جایی اسلایدر بر حسب عرض اولین کارت
  const getStepDistance = () => {
    const firstCard = track.querySelector(".deal-card");
    return firstCard ? firstCard.offsetWidth + 18 : 300;
  };

  // تشخیص استاندارد جهت RTL در مرورگرهای مختلف
  const scrollTrack = (direction) => {
    const distance = getStepDistance();
    const sign = direction === "left" ? -1 : 1;
    
    // در چیدمان راست‌به‌چپ (RTL)، حرکت به سمت راست/چپ بر حسب جهت اسکرول مرورگر
    track.scrollBy({
      left: sign * distance,
      behavior: "smooth"
    });
  };

  if (btnLeft) {
    btnLeft.addEventListener("click", () => scrollTrack("left"));
  }

  if (btnRight) {
    btnRight.addEventListener("click", () => scrollTrack("right"));
  }

  // پشتیبانی از کشیدن با ماوس در دسکتاپ (Mouse Drag to Scroll)
  let isDown = false;
  let startX;
  let scrollLeft;

  track.addEventListener("mousedown", (e) => {
    // جلوگیری از تداخل اگر روی دکمه‌های داخلی کارت کلیک شده باشد
    if (e.target.closest("button") || e.target.closest("a")) return;
    isDown = true;
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });

  window.addEventListener("mouseup", () => {
    isDown = false;
  });

  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5; // ضریب نرمی حرکت
    track.scrollLeft = scrollLeft - walk;
  });
}

// راه‌اندازی ماژول‌های تکمیلی پس از بارگذاری سند
document.addEventListener("DOMContentLoaded", () => {
  initSpecialDealsCountdown();
  initDealsSlider();
});
