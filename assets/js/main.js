(() => {
  const MAIL = "ccimitidja.20@gmail.com";
  const REMOTE = "https://ccimitidjablida.pages.dev/";
  const $$ = (s) => [...document.querySelectorAll(s)];

  // Images : fichier local, sinon celui du site actuel, sinon emblème de remplacement / masqué.
  $$("img[src^='images/']").forEach((img) => {
    const local = img.getAttribute("src");
    const link = img.closest("a.doc");
    let tried = false;
    const onError = () => {
      if (!tried) {
        tried = true;
        img.src = REMOTE + local;
        if (link) link.href = REMOTE + local;
      } else if (img.dataset.fallback) {
        img.onerror = null;
        img.src = img.dataset.fallback;
      } else {
        img.classList.add("missing");
      }
    };
    img.onerror = onError;
    if (img.complete && !img.naturalWidth) onError();
    else if (img.loading === "lazy" && link) {
      // lien direct utilisable avant le chargement différé de l'image
      link.href = REMOTE + local;
      img.addEventListener("load", () => { link.href = img.src; });
    }
  });

  // Langues : le français est lu dans le HTML, AR/EN viennent de i18n.js
  const nodes = $$("[data-i18n]");
  const french = nodes.map((n) => n.textContent);
  let lang = "fr";
  function setLang(next) {
    lang = ["fr", "ar", "en"].includes(next) ? next : "fr";
    nodes.forEach((n, i) => {
      const t = window.I18N[n.dataset.i18n];
      n.textContent = lang === "fr" || !t ? french[i] : t[lang === "ar" ? 0 : 1];
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $$(".status").forEach((s) => (s.textContent = ""));
    try { localStorage.setItem("lang", lang); } catch {}
  }
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
  let saved;
  try { saved = localStorage.getItem("lang"); } catch {}
  setLang(new URLSearchParams(location.search).get("lang") || saved || "fr");

  // Menu mobile
  const burger = document.querySelector(".burger");
  const nav = document.getElementById("nav");
  const menu = (open) => {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  };
  burger.addEventListener("click", () => menu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && menu(false));
  addEventListener("keydown", (e) => e.key === "Escape" && menu(false));

  // Pré-sélection du sujet du formulaire de contact
  $$("[data-subject]").forEach((a) =>
    a.addEventListener("click", () => {
      const opt = document.querySelector(`#form-contact option[data-key="${a.dataset.subject}"]`);
      if (opt) opt.selected = true;
    })
  );

  // Formulaires : site statique, la demande part via la messagerie du visiteur
  $$("form[data-mail-subject]").forEach((form) =>
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const body = [...new FormData(form)].map(([k, v]) => `${k} : ${v}`).join("\r\n");
      const choice = form.querySelector("select").value;
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent(`${form.dataset.mailSubject} – ${choice}`)}&body=${encodeURIComponent(body)}`;
      const t = window.I18N["form.done"];
      form.querySelector(".status").textContent =
        lang === "fr" ? `Si votre messagerie ne s'ouvre pas, écrivez à ${MAIL} ou appelez le 0661 61 32 05.` : t[lang === "ar" ? 0 : 1];
    })
  );

  document.getElementById("year").textContent = new Date().getFullYear();
})();
