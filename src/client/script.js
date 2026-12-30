// All client behaviour, added on top of finished HTML (progressive enhancement).
// Rules: hooks are data-* attributes; each feature is `if (element) { … }`, so
// one script serves every page; without JS all content is still there.
// Heavy code (three.js, Firebase) is split into chunks loaded only when needed.

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Mobile menu ------------------------------------------------------------ */
const menuBtn = document.querySelector("[data-menu-btn]");
const menu = document.querySelector("[data-menu]");
if (menuBtn && menu) {
  menuBtn.hidden = false;
  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
  };
  menuBtn.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      menuBtn.focus();
    }
  });
}

/* Back to top ------------------------------------------------------------ */
const toTop = document.querySelector("[data-to-top]");
if (toTop) {
  const update = () => (toTop.hidden = window.scrollY < 800);
  window.addEventListener("scroll", update, { passive: true });
  update();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));
}

/* Reveal on scroll ------------------------------------------------------- */
// CSS animates `translate` and `opacity` (not `transform`), so the reveal
// never fights hover transforms. Reduced motion: CSS shows everything at once.
const revealItems = document.querySelectorAll("[data-reveal]");
if (revealItems.length) {
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
}

/* 3D model viewers ------------------------------------------------------- */
// three.js (~600 KB) is a separate chunk, loaded when a viewer comes near the viewport.
const viewers = document.querySelectorAll("[data-model-viewer]");
if (viewers.length) {
  const mount = (root) =>
    import("./model-viewer.js")
      .then(({ mountViewer }) => mountViewer(root))
      .catch((error) => {
        console.error("3D viewer failed:", error);
        const status = root.querySelector("[data-model-status]");
        if (status) status.textContent = "Не вдалося показати 3D-модель.";
      });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          mount(entry.target);
        }
      },
      { rootMargin: "300px 0px" },
    );
    viewers.forEach((viewer) => observer.observe(viewer));
  } else {
    viewers.forEach(mount);
  }
}

/* Order form ------------------------------------------------------------- */
const contact = document.querySelector("[data-contact-form]");
if (contact) {
  const MAX_FILES = 5;
  const MAX_SIZE = 50 * 1024 * 1024;

  const form = contact.querySelector("form");
  const input = form.querySelector('input[type="file"]');
  const allowed = input.accept.split(",");
  const dropzone = form.querySelector("[data-dropzone]");
  const list = form.querySelector("[data-file-list]");
  const errorBox = form.querySelector("[data-form-error]");
  const submit = form.querySelector('button[type="submit"]');
  const submitLabel = submit.textContent;
  let files = [];

  // The lead module (Cloudinary + Firebase) loads on first interaction.
  let leadModule;
  const loadLead = () => (leadModule ||= import("./lead.js"));
  form.addEventListener("focusin", loadLead, { once: true });

  const showError = (message) => {
    errorBox.textContent = message;
    errorBox.hidden = !message;
  };

  // Two either/or rules: phone or email, description or file. Filling in one
  // makes the other optional. The browser shows these messages like its own.
  const { phone, email, message } = form.elements;
  const hasText = (field) => field.value.trim() !== "";
  const updateRequired = () => {
    phone.setCustomValidity(hasText(phone) || hasText(email) ? "" : "Вкажіть телефон або email.");
    message.setCustomValidity(hasText(message) || files.length ? "" : "Опишіть завдання або додайте файл.");
  };
  form.addEventListener("input", updateRequired);
  updateRequired();

  const renderFiles = (progress = {}) => {
    updateRequired();
    list.replaceChildren(
      ...files.map((file, index) => {
        const item = document.createElement("li");
        item.className = "file-item";
        const name = document.createElement("span");
        name.textContent = file.name;
        item.append(name);
        if (progress[index] !== undefined) {
          const percent = document.createElement("small");
          percent.textContent = `${progress[index]}%`;
          item.append(percent);
        }
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "✕";
        remove.setAttribute("aria-label", `Видалити ${file.name}`);
        remove.addEventListener("click", () => {
          files = files.filter((_, i) => i !== index);
          renderFiles();
        });
        item.append(remove);
        return item;
      }),
    );
  };

  const addFiles = (selected) => {
    showError("");
    const incoming = Array.from(selected || []);
    if (files.length + incoming.length > MAX_FILES) return showError(`Можна додати не більше ${MAX_FILES} файлів.`);
    const problems = [];
    for (const file of incoming) {
      const ext = `.${file.name.split(".").pop().toLowerCase()}`;
      if (!file.type.startsWith("image/") && !allowed.includes(ext)) problems.push(`${file.name}: недопустимий формат`);
      else if (file.size > MAX_SIZE) problems.push(`${file.name}: файл більший за 50 МБ`);
      else files.push(file);
    }
    if (problems.length) showError(problems.join(". ") + ".");
    renderFiles();
  };

  input.addEventListener("change", () => {
    addFiles(input.files);
    input.value = "";
  });
  dropzone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropzone.classList.add("active");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("active"));
  dropzone.addEventListener("drop", (event) => {
    event.preventDefault();
    dropzone.classList.remove("active");
    addFiles(event.dataTransfer.files);
  });

  // The button is disabled in the HTML, so the form can't be sent without JS.
  submit.disabled = false;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form.botcheck.checked) return;
    showError("");
    submit.disabled = true;
    submit.textContent = files.length ? "Завантаження…" : "Надсилаємо…";
    const progress = {};
    try {
      const { uploadFile, saveLead } = await loadLead();
      const uploaded = [];
      for (const [index, file] of files.entries()) {
        const url = await uploadFile(file, (value) => {
          progress[index] = value;
          renderFiles(progress);
        });
        uploaded.push({ name: file.name, url });
      }
      await saveLead({
        name: form.name.value.trim(),
        phone: phone.value.trim(),
        email: email.value.trim(),
        message: message.value.trim(),
        files: uploaded,
      });
      files = [];
      form.reset();
      renderFiles();
      contact.querySelector("[data-form-body]").hidden = true;
      const success = contact.querySelector("[data-form-success]");
      success.hidden = false;
      success.setAttribute("tabindex", "-1");
      success.focus();
    } catch (error) {
      console.error("Lead submit failed:", error);
      showError("Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.");
    } finally {
      submit.disabled = false;
      submit.textContent = submitLabel;
    }
  });
}
