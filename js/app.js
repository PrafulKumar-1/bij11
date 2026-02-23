(() => {
  "use strict";

  const STORAGE_KEY = "prafulExportsProducts";
  const MAX_FILE_SIZE = 5 * 1024 * 1024;
  const FALLBACK_IMAGE = "assets/images/logo-mark.svg";

  const defaultProducts = [
    {
      id: 1,
      name: "Organic Spices Mix",
      category: "Spices",
      image: "assets/images/premium/product-01.jpg",
      desc: "Premium export quality organic spice blend for retail packs and bulk global distribution.",
      hscode: "0910",
      moq: "100 kg",
      priceRange: "USD 4.5 - 6.2 / kg",
      notes: "Vacuum and private-label packing available"
    },
    {
      id: 2,
      name: "Cotton Fabrics",
      category: "Textiles",
      image: "assets/images/premium/product-02.jpg",
      desc: "100% cotton export fabric rolls suitable for garments, uniforms, and home textiles.",
      hscode: "5208",
      moq: "500 m",
      priceRange: "USD 1.8 - 2.7 / m",
      notes: "Color fastness and weave customization supported"
    },
    {
      id: 3,
      name: "Herbal Capsules",
      category: "Ayurvedic",
      image: "assets/images/premium/product-03.jpg",
      desc: "Ayurvedic herbal capsules manufactured under quality controls for export wellness markets.",
      hscode: "3004",
      moq: "20,000 caps",
      priceRange: "USD 0.08 - 0.14 / cap",
      notes: "Custom formulations and carton branding available"
    },
    {
      id: 4,
      name: "Vitamin Gummies",
      category: "Nutraceuticals",
      image: "assets/images/premium/product-04.jpg",
      desc: "Nutraceutical gummy supplements in assorted flavors for children and adult wellness lines.",
      hscode: "2106",
      moq: "8,000 jars",
      priceRange: "USD 1.2 - 2.0 / jar",
      notes: "Sugar-free and vegan variants on request"
    },
    {
      id: 5,
      name: "Pain Relief Gel",
      category: "Pharmaceuticals",
      image: "assets/images/premium/product-05.jpg",
      desc: "Topical analgesic gel produced with export documentation and compliant packaging options.",
      hscode: "3004",
      moq: "5,000 tubes",
      priceRange: "USD 0.75 - 1.4 / tube",
      notes: "Supports buyer formula and bilingual label formats"
    },
    {
      id: 6,
      name: "Ayurvedic Oil",
      category: "Ayurvedic",
      image: "assets/images/premium/product-06.jpg",
      desc: "Traditional ayurvedic therapeutic oil for personal care and wellness distribution channels.",
      hscode: "3304",
      moq: "3,000 bottles",
      priceRange: "USD 1.1 - 2.3 / bottle",
      notes: "Amber glass and PET bottle options"
    },
    {
      id: 7,
      name: "Surgical Gloves",
      category: "Pharmaceuticals",
      image: "assets/images/premium/product-07.jpg",
      desc: "Sterile surgical gloves with powder-free options for hospitals and clinical procurement.",
      hscode: "4015",
      moq: "50,000 pairs",
      priceRange: "USD 0.09 - 0.18 / pair",
      notes: "ISO and CE aligned supply chains"
    },
    {
      id: 8,
      name: "Diagnostic Test Strips",
      category: "Pharmaceuticals",
      image: "assets/images/premium/product-08.jpg",
      desc: "Diagnostic strips for glucose and rapid testing categories sourced from certified partners.",
      hscode: "3822",
      moq: "10,000 boxes",
      priceRange: "USD 0.55 - 0.95 / box",
      notes: "Batch traceability and customs docs included"
    },
    {
      id: 9,
      name: "LED Driver Units",
      category: "Electronics",
      image: "assets/images/premium/product-09.jpg",
      desc: "Reliable LED driver units for commercial lighting, industrial systems, and OEM assembly.",
      hscode: "8504",
      moq: "2,000 units",
      priceRange: "USD 3.9 - 5.8 / unit",
      notes: "Input voltage and watt options available"
    },
    {
      id: 10,
      name: "Copper Wire Roll",
      category: "Electronics",
      image: "assets/images/premium/product-10.jpg",
      desc: "High conductivity copper wire coils for electrical manufacturing and infrastructure exports.",
      hscode: "7408",
      moq: "1,500 rolls",
      priceRange: "USD 18 - 24 / roll",
      notes: "Gauge customization available"
    },
    {
      id: 11,
      name: "Cardamom Premium",
      category: "Spices",
      image: "assets/images/premium/product-11.jpg",
      desc: "Hand-selected premium cardamom with graded quality suitable for wholesale food importers.",
      hscode: "0908",
      moq: "80 kg",
      priceRange: "USD 11 - 14 / kg",
      notes: "Sortex-clean and moisture-tested lots"
    },
    {
      id: 12,
      name: "Protein Supplement",
      category: "Nutraceuticals",
      image: "assets/images/premium/product-12.jpg",
      desc: "High-protein nutraceutical powder blends for sports nutrition and wellness retail brands.",
      hscode: "2106",
      moq: "2,500 jars",
      priceRange: "USD 3.2 - 5.9 / jar",
      notes: "Private-label scoops, pouches, and jars"
    }
  ];

  const refs = {};
  let products = [];
  let editingProductId = null;
  let uploadedImageData = "";
  let revealObserver = null;
  let counterObserver = null;

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    cacheDom();
    products = loadProducts();
    bindEvents();
    setupRevealObserver();
    setupCounterObserver();
    renderProducts();
    renderProductSchema();
    observeReveals(document.querySelectorAll(".reveal"));
    observeCounters(document.querySelectorAll("[data-counter]"));
  }

  function cacheDom() {
    refs.productGrid = document.getElementById("productGrid");
    refs.productForm = document.getElementById("productForm");
    refs.formStatus = document.getElementById("formStatus");
    refs.dropZone = document.getElementById("dropZone");
    refs.dropContent = refs.dropZone.querySelector(".drop-content");
    refs.productImageInput = document.getElementById("productImage");
    refs.uploadPreview = document.getElementById("uploadPreview");
    refs.submitProductBtn = document.getElementById("submitProductBtn");
    refs.cancelEditBtn = document.getElementById("cancelEditBtn");
    refs.editProductId = document.getElementById("editProductId");

    refs.productName = document.getElementById("productName");
    refs.productCategory = document.getElementById("productCategory");
    refs.productDescription = document.getElementById("productDescription");
    refs.productHsCode = document.getElementById("productHsCode");
    refs.productMoq = document.getElementById("productMoq");
    refs.productPriceRange = document.getElementById("productPriceRange");
    refs.productNotes = document.getElementById("productNotes");

    refs.productCategoryFilter = document.getElementById("productCategoryFilter");
    refs.productSearchInput = document.getElementById("productSearchInput");
    refs.headerSearchInput = document.getElementById("headerSearchInput");
    refs.headerSearchForm = document.getElementById("headerSearchForm");
    refs.resetFiltersBtn = document.getElementById("resetFiltersBtn");

    refs.contactForm = document.getElementById("contactForm");
    refs.contactStatus = document.getElementById("contactStatus");

    refs.productModal = document.getElementById("productModal");
    refs.productModalTitle = document.getElementById("productModalTitle");
    refs.productModalBody = document.getElementById("productModalBody");

    refs.dynamicProductSchema = document.getElementById("dynamicProductSchema");
  }

  function bindEvents() {
    refs.productForm.addEventListener("submit", handleProductFormSubmit);
    refs.cancelEditBtn.addEventListener("click", resetProductForm);

    refs.productCategoryFilter.addEventListener("change", renderProducts);

    refs.productSearchInput.addEventListener("input", () => {
      refs.headerSearchInput.value = refs.productSearchInput.value;
      renderProducts();
    });

    refs.headerSearchInput.addEventListener("input", () => {
      refs.productSearchInput.value = refs.headerSearchInput.value;
      renderProducts();
    });

    refs.headerSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      refs.productSearchInput.value = refs.headerSearchInput.value;
      renderProducts();
      jumpToSection("products");
    });

    refs.resetFiltersBtn.addEventListener("click", () => {
      refs.productCategoryFilter.value = "All";
      refs.productSearchInput.value = "";
      refs.headerSearchInput.value = "";
      renderProducts();
    });

    refs.productGrid.addEventListener("click", handleGridAction);

    refs.dropZone.addEventListener("click", () => refs.productImageInput.click());
    refs.dropZone.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        refs.productImageInput.click();
      }
    });

    refs.productImageInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (file) {
        processImageFile(file);
      }
    });

    refs.dropZone.addEventListener("dragover", (event) => {
      event.preventDefault();
      refs.dropZone.classList.add("active");
    });

    refs.dropZone.addEventListener("dragleave", () => {
      refs.dropZone.classList.remove("active");
    });

    refs.dropZone.addEventListener("drop", (event) => {
      event.preventDefault();
      refs.dropZone.classList.remove("active");
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (file) {
        processImageFile(file);
      }
    });

    document.querySelectorAll("[data-category-link]").forEach((anchor) => {
      anchor.addEventListener("click", () => {
        const category = anchor.dataset.categoryLink || "All";
        refs.productCategoryFilter.value = category;
        renderProducts();
      });
    });

    refs.contactForm.addEventListener("submit", handleContactSubmit);

    const navLinks = document.querySelectorAll("#mainNav .nav-link");
    const navEl = document.getElementById("mainNav");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const collapse = bootstrap.Collapse.getInstance(navEl);
        if (collapse) {
          collapse.hide();
        }
      });
    });
  }

  function loadProducts() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        saveProducts(defaultProducts);
        return [...defaultProducts];
      }

      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        saveProducts(defaultProducts);
        return [...defaultProducts];
      }

      return parsed.map(normalizeProduct).filter((item) => item.name);
    } catch (error) {
      console.error("Unable to parse product catalog from localStorage", error);
      saveProducts(defaultProducts);
      return [...defaultProducts];
    }
  }

  function saveProducts(productList) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(productList));
      return true;
    } catch (error) {
      console.error("Unable to save products", error);
      showStatus(refs.formStatus, "Storage limit reached. Try removing some large image entries.", "danger");
      return false;
    }
  }

  function normalizeProduct(rawProduct) {
    const normalizedImage = migrateLegacyImagePath(sanitizeText(rawProduct.image));

    return {
      id: Number(rawProduct.id) || Date.now(),
      name: sanitizeText(rawProduct.name),
      category: sanitizeText(rawProduct.category),
      image: normalizedImage || FALLBACK_IMAGE,
      desc: sanitizeText(rawProduct.desc),
      hscode: sanitizeText(rawProduct.hscode),
      moq: sanitizeText(rawProduct.moq),
      priceRange: sanitizeText(rawProduct.priceRange),
      notes: sanitizeText(rawProduct.notes)
    };
  }

  function sanitizeText(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function migrateLegacyImagePath(imagePath) {
    if (!imagePath) {
      return "";
    }

    const legacyMatch = imagePath.match(/^assets\/images\/product-(\d{2})\.svg$/);
    if (legacyMatch) {
      return `assets/images/premium/product-${legacyMatch[1]}.jpg`;
    }

    const premiumSvgMatch = imagePath.match(/^assets\/images\/premium\/product-(\d{2})\.svg$/);
    if (premiumSvgMatch) {
      return `assets/images/premium/product-${premiumSvgMatch[1]}.jpg`;
    }

    return imagePath;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getFilteredProducts() {
    const selectedCategory = refs.productCategoryFilter.value;
    const searchText = refs.productSearchInput.value.trim().toLowerCase();

    return products.filter((product) => {
      const categoryMatch = selectedCategory === "All" || product.category === selectedCategory;
      if (!categoryMatch) {
        return false;
      }

      if (!searchText) {
        return true;
      }

      const searchable = [
        product.name,
        product.category,
        product.desc,
        product.hscode,
        product.moq,
        product.priceRange,
        product.notes
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(searchText);
    });
  }

  function renderProducts() {
    const filtered = getFilteredProducts();

    if (filtered.length === 0) {
      refs.productGrid.innerHTML = `
        <div class="col-12">
          <div class="no-products">
            <h3 class="h5">No matching products found</h3>
            <p class="mb-0">Try changing search text or category filter.</p>
          </div>
        </div>
      `;
      return;
    }

    refs.productGrid.innerHTML = filtered
      .map((product, index) => {
        const safeName = escapeHtml(product.name);
        const safeCategory = escapeHtml(product.category);
        const safeDesc = escapeHtml(product.desc || "Export quality product available on buyer requirements.");
        const safeHsCode = escapeHtml(product.hscode || "N/A");
        const safeMoq = escapeHtml(product.moq || "As required");
        const safePrice = escapeHtml(product.priceRange || "On request");
        const safeImage = escapeHtml(product.image || FALLBACK_IMAGE);
        const revealDelay = (index % 4) * 55;

        return `
          <div class="col">
            <article class="product-card h-100 reveal" data-reveal-delay="${revealDelay}">
              <img src="${safeImage}" loading="lazy" alt="${safeName} export product image" width="300" height="300">
              <div class="product-card-body">
                <h3>${safeName}</h3>
                <p class="product-desc">${safeDesc}</p>
                <div class="product-meta">
                  <span><strong>Category:</strong> ${safeCategory}</span>
                  <span><strong>HS Code:</strong> ${safeHsCode}</span>
                  <span><strong>MOQ:</strong> ${safeMoq}</span>
                  <span><strong>Price:</strong> ${safePrice}</span>
                </div>
                <div class="card-actions">
                  <button type="button" class="btn btn-primary view-details-btn" data-id="${product.id}">View Details</button>
                  <button type="button" class="btn btn-outline-primary edit-product-btn" data-id="${product.id}">Update</button>
                  <button type="button" class="btn btn-outline-danger delete-product-btn" data-id="${product.id}">Delete</button>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join("");

    observeReveals(refs.productGrid.querySelectorAll(".reveal"));
  }

  function handleGridAction(event) {
    const trigger = event.target.closest("button[data-id]");
    if (!trigger) {
      return;
    }

    const productId = Number(trigger.dataset.id);
    if (!productId) {
      return;
    }

    if (trigger.classList.contains("view-details-btn")) {
      openDetailsModal(productId);
      return;
    }

    if (trigger.classList.contains("edit-product-btn")) {
      startEdit(productId);
      return;
    }

    if (trigger.classList.contains("delete-product-btn")) {
      deleteProduct(productId);
    }
  }

  function openDetailsModal(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) {
      return;
    }

    refs.productModalTitle.textContent = product.name;
    refs.productModalBody.innerHTML = `
      <img src="${escapeHtml(product.image || FALLBACK_IMAGE)}" alt="${escapeHtml(product.name)} preview" class="mb-3" loading="lazy">
      <p class="mb-2"><strong>Category:</strong> ${escapeHtml(product.category)}</p>
      <p class="mb-2"><strong>Description:</strong> ${escapeHtml(product.desc)}</p>
      <p class="mb-2"><strong>HS Code:</strong> ${escapeHtml(product.hscode || "N/A")}</p>
      <p class="mb-2"><strong>MOQ:</strong> ${escapeHtml(product.moq || "As required")}</p>
      <p class="mb-2"><strong>Price Range:</strong> ${escapeHtml(product.priceRange || "On request")}</p>
      <p class="mb-0"><strong>Buyer Notes:</strong> ${escapeHtml(product.notes || "Available on inquiry")}</p>
    `;

    const modal = bootstrap.Modal.getOrCreateInstance(refs.productModal);
    modal.show();
  }

  function startEdit(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) {
      return;
    }

    editingProductId = product.id;
    refs.editProductId.value = String(product.id);

    refs.productName.value = product.name;
    refs.productCategory.value = product.category;
    refs.productDescription.value = product.desc;
    refs.productHsCode.value = product.hscode;
    refs.productMoq.value = product.moq;
    refs.productPriceRange.value = product.priceRange;
    refs.productNotes.value = product.notes;

    uploadedImageData = product.image;
    setUploadPreview(product.image);

    refs.submitProductBtn.textContent = "Update Catalog Entry";
    refs.cancelEditBtn.classList.remove("d-none");

    refs.productForm.classList.remove("was-validated");
    showStatus(refs.formStatus, "Editing mode enabled. Update fields and submit.", "info");
    jumpToSection("upload");
  }

  function resetProductForm() {
    editingProductId = null;
    uploadedImageData = "";
    refs.editProductId.value = "";

    refs.productForm.reset();
    refs.productForm.classList.remove("was-validated");
    refs.submitProductBtn.textContent = "Add to Catalog";
    refs.cancelEditBtn.classList.add("d-none");

    setUploadPreview("");
  }

  function handleProductFormSubmit(event) {
    event.preventDefault();

    if (!refs.productForm.checkValidity()) {
      refs.productForm.classList.add("was-validated");
      showStatus(refs.formStatus, "Please complete all required product fields.", "danger");
      return;
    }

    if (!editingProductId && !uploadedImageData) {
      showStatus(refs.formStatus, "Please upload a product image before adding to catalog.", "danger");
      return;
    }

    const payload = {
      id: editingProductId || Date.now(),
      name: refs.productName.value.trim(),
      category: refs.productCategory.value,
      image: uploadedImageData || FALLBACK_IMAGE,
      desc: refs.productDescription.value.trim(),
      hscode: refs.productHsCode.value.trim(),
      moq: refs.productMoq.value.trim(),
      priceRange: refs.productPriceRange.value.trim(),
      notes: refs.productNotes.value.trim()
    };

    if (editingProductId) {
      products = products.map((product) => (product.id === editingProductId ? payload : product));
      if (!saveProducts(products)) {
        return;
      }

      renderProducts();
      renderProductSchema();
      showStatus(refs.formStatus, "Product updated in catalog.", "success");
      resetProductForm();
      jumpToSection("products");
      return;
    }

    products = [payload, ...products];
    if (!saveProducts(products)) {
      return;
    }

    renderProducts();
    renderProductSchema();
    showStatus(refs.formStatus, "New product added to catalog.", "success");
    resetProductForm();
    jumpToSection("products");
  }

  function deleteProduct(productId) {
    const selected = products.find((product) => product.id === productId);
    if (!selected) {
      return;
    }

    const confirmed = window.confirm(`Delete ${selected.name} from catalog?`);
    if (!confirmed) {
      return;
    }

    products = products.filter((product) => product.id !== productId);
    if (!saveProducts(products)) {
      return;
    }

    if (editingProductId === productId) {
      resetProductForm();
    }

    renderProducts();
    renderProductSchema();
    showStatus(refs.formStatus, "Product deleted from catalog.", "warning");
  }

  function handleContactSubmit(event) {
    event.preventDefault();

    if (!refs.contactForm.checkValidity()) {
      refs.contactForm.classList.add("was-validated");
      showStatus(refs.contactStatus, "Please fill all required contact fields correctly.", "danger");
      return;
    }

    refs.contactForm.classList.remove("was-validated");
    refs.contactForm.reset();
    showStatus(refs.contactStatus, "Inquiry submitted successfully. Our team will contact you shortly.", "success");
  }

  async function processImageFile(file) {
    if (!file.type.startsWith("image/")) {
      showStatus(refs.formStatus, "Only image files are supported.", "danger");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      showStatus(refs.formStatus, "Image is larger than 5MB. Please upload a smaller file.", "danger");
      return;
    }

    try {
      const dataUrl = await compressImage(file, 900, 0.82);
      uploadedImageData = dataUrl;
      setUploadPreview(dataUrl);
      showStatus(refs.formStatus, "Image uploaded and optimized.", "success");
    } catch (error) {
      console.error("Image processing error", error);
      showStatus(refs.formStatus, "Unable to process image. Please try a different file.", "danger");
    }
  }

  function setUploadPreview(src) {
    if (!src) {
      refs.uploadPreview.src = "";
      refs.uploadPreview.classList.add("d-none");
      refs.dropContent.classList.remove("d-none");
      return;
    }

    refs.uploadPreview.src = src;
    refs.uploadPreview.classList.remove("d-none");
    refs.dropContent.classList.add("d-none");
  }

  function compressImage(file, maxDimension, quality) {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();

      fileReader.onload = () => {
        const result = fileReader.result;
        if (typeof result !== "string") {
          reject(new Error("Invalid image data"));
          return;
        }

        if (file.type === "image/svg+xml") {
          resolve(result);
          return;
        }

        const image = new Image();
        image.onload = () => {
          let { width, height } = image;

          if (width > maxDimension || height > maxDimension) {
            if (width >= height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;

          const context = canvas.getContext("2d");
          if (!context) {
            reject(new Error("Canvas unavailable"));
            return;
          }

          context.drawImage(image, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };

        image.onerror = () => reject(new Error("Could not load image"));
        image.src = result;
      };

      fileReader.onerror = () => reject(new Error("File read failed"));
      fileReader.readAsDataURL(file);
    });
  }

  function jumpToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (!element) {
      return;
    }

    const headerOffset = 88;
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = Math.max(elementPosition - headerOffset, 0);

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }

  function showStatus(target, message, type) {
    if (!target) {
      return;
    }

    target.className = `alert alert-${type}`;
    target.textContent = message;
    target.classList.remove("d-none");

    window.clearTimeout(target._hideTimeout);
    target._hideTimeout = window.setTimeout(() => {
      target.classList.add("d-none");
    }, 3800);
  }

  function setupRevealObserver() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealObserver = null;
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -6% 0px"
      }
    );
  }

  function observeReveals(elements) {
    elements.forEach((element) => {
      if (!(element instanceof HTMLElement)) {
        return;
      }

      const delay = Number(element.dataset.revealDelay || 0);
      element.style.transitionDelay = `${Math.max(0, delay)}ms`;

      if (!revealObserver) {
        element.classList.add("is-visible");
        return;
      }

      revealObserver.observe(element);
    });
  }

  function setupCounterObserver() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      counterObserver = null;
      return;
    }

    counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.55
      }
    );
  }

  function observeCounters(elements) {
    elements.forEach((element) => {
      if (!(element instanceof HTMLElement)) {
        return;
      }

      if (!counterObserver) {
        animateCounter(element, true);
        return;
      }

      counterObserver.observe(element);
    });
  }

  function animateCounter(counterElement, instant = false) {
    if (!(counterElement instanceof HTMLElement) || counterElement.dataset.animated === "1") {
      return;
    }

    const targetValue = Number(counterElement.dataset.counter || "0");
    if (!Number.isFinite(targetValue) || targetValue <= 0) {
      counterElement.textContent = "0+";
      counterElement.dataset.animated = "1";
      return;
    }

    counterElement.dataset.animated = "1";

    if (instant) {
      counterElement.textContent = formatCounterValue(targetValue);
      return;
    }

    const startTime = performance.now();
    const duration = 1400;

    const step = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = targetValue * eased;
      counterElement.textContent = formatCounterValue(currentValue);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }

  function formatCounterValue(value) {
    const rounded = Math.round(value);
    if (rounded >= 1000) {
      return `${rounded.toLocaleString()}+`;
    }
    return `${rounded}+`;
  }

  function renderProductSchema() {
    if (!refs.dynamicProductSchema) {
      return;
    }

    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Praful Exports Product Catalog",
      itemListElement: products.slice(0, 50).map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.name,
          category: product.category,
          sku: String(product.id),
          description: product.desc,
          image: normalizeSchemaImage(product.image),
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            price: extractFirstPrice(product.priceRange),
            availability: "https://schema.org/InStock",
            seller: {
              "@type": "Organization",
              name: "Praful Exports"
            }
          }
        }
      }))
    };

    refs.dynamicProductSchema.textContent = JSON.stringify(schema);
  }

  function normalizeSchemaImage(src) {
    if (!src) {
      return absoluteUrl(FALLBACK_IMAGE);
    }

    if (src.startsWith("data:")) {
      return absoluteUrl(FALLBACK_IMAGE);
    }

    return absoluteUrl(src);
  }

  function absoluteUrl(path) {
    try {
      return new URL(path, window.location.href).href;
    } catch (_error) {
      return path;
    }
  }

  function extractFirstPrice(priceRange) {
    const match = (priceRange || "").match(/\d+(\.\d+)?/);
    return match ? match[0] : "0";
  }
})();
