(() => {
  "use strict";
  const L = window.LOJA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  const byId = Object.fromEntries(L.produtos.map(p => [p.id, p]));
  const tiersOf = p => [...p.precos].sort((a, b) => a.min - b.min);
  const unitPrice = (p, q) => { let u = tiersOf(p)[0].preco; for (const t of tiersOf(p)) if (q >= t.min) u = t.preco; return u; };
  const wppLink = msg => `https://wa.me/${L.whatsapp}?text=${encodeURIComponent(msg)}`;

  /* ---------- Textos da loja ---------- */
  $$("[data-loja]").forEach(el => { el.textContent = L[el.dataset.loja] ?? ""; });
  document.title = `${L.nome} · Sublimação Personalizada`;
  $("#year").textContent = new Date().getFullYear();
  $("#footWpp").href = wppLink(`Olá, ${L.nome}! Vim pelo site e quero fazer um orçamento.`);
  const insta = $("#footInsta");
  if (L.instagram) { insta.href = `https://instagram.com/${L.instagram}`; insta.textContent = `@${L.instagram}`; } else insta.remove();

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Fundo: rede de partículas ---------- */
  (function particles() {
    const cv = $("#fx"), ctx = cv.getContext("2d");
    let w, h, dpr, pts = [];
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, (w * h) / 14000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, c: Math.random() < .5 ? "0,240,255" : "255,43,214" }));
    };
    resize(); addEventListener("resize", resize);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 12000) { ctx.strokeStyle = `rgba(${a.c},${.18 * (1 - d2 / 12000)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.fillStyle = `rgba(${a.c},.8)`; ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, 7); ctx.fill();
      }
      if (!reduceMotion) requestAnimationFrame(draw);
    };
    draw();
  })();

  /* ---------- Palavra digitando ---------- */
  (function typer() {
    const el = $("#typeWord");
    const words = ["canecas", "camisetas", "almofadas", "brindes", "presentes", "memórias"];
    if (reduceMotion) return;
    let wi = 0, ci = words[0].length, del = true;
    const tick = () => {
      const w = words[wi];
      ci += del ? -1 : 1;
      el.textContent = w.slice(0, ci);
      let wait = del ? 45 : 85;
      if (!del && ci === w.length) { del = true; wait = 1600; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; wait = 250; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 1800);
  })();

  /* ---------- Caneca 3D (CSS puro) ---------- */
  function createMug(host, { auto = 0.35, start = -20 } = {}) {
    const N = 40, R = 78, H = 172, step = 360 / N;
    const fw = 2 * R * Math.tan(Math.PI / N);      // largura de cada fatia
    const texW = fw * N;
    const scale = document.createElement("div"); scale.className = "mug-scale";
    const mug = document.createElement("div"); mug.className = "mug";
    mug.style.cssText = `left:0;top:${-H / 2}px`;
    const shades = [];
    for (let i = 0; i < N; i++) {
      const f = document.createElement("div"); f.className = "mug-face";
      f.style.cssText = `left:${-fw / 2 - .4}px;width:${fw + .8}px;height:${H}px;` +
        `transform:rotateY(${i * step}deg) translateZ(${R}px);` +
        `background-size:${texW}px ${H}px;background-position:${-(texW / 2 + i * fw - fw / 2)}px 0`;
      const s = document.createElement("i"); f.appendChild(s); shades.push(s);
      mug.appendChild(f);
    }
    const rim = document.createElement("div"); rim.className = "mug-rim";
    rim.style.cssText = `width:${2 * R}px;height:${2 * R}px;left:${-R}px;top:${-R}px`;
    mug.appendChild(rim);
    [-6, 0, 6].forEach(z => {
      const hd = document.createElement("div"); hd.className = "mug-handle";
      hd.style.cssText = `width:56px;height:112px;left:0;top:${(H - 112) / 2}px;transform-origin:0 50%;transform:rotateY(90deg) translateZ(${z}px) translateX(${R - 8}px)`;
      mug.appendChild(hd);
    });
    scale.appendChild(mug); host.appendChild(scale);
    const sh = document.createElement("div"); sh.className = "mug-shadow"; host.appendChild(sh);

    let rot = start, vel = auto, dragging = false, lastX = 0, visible = true, idle = 0;
    const render = () => {
      mug.style.transform = `rotateX(-14deg) rotateY(${rot}deg)`;
      for (let i = 0; i < N; i++) {
        const c = Math.cos((i * step + rot) * Math.PI / 180);
        shades[i].style.opacity = c <= 0 ? .6 : (.55 * (1 - c) ** 1.4).toFixed(3);
      }
    };
    let last = performance.now();
    const loop = now => {
      const k = Math.min(4, (now - last) / 16.67); last = now; // independe do FPS do aparelho
      if (visible && !dragging) {
        idle += k;
        if (idle > 60) vel += ((reduceMotion ? 0 : auto) - vel) * .02 * k;
        rot += vel * k;
        render();
      }
      requestAnimationFrame(loop);
    };
    host.addEventListener("pointerdown", e => { dragging = true; lastX = e.clientX; host.setPointerCapture(e.pointerId); });
    host.addEventListener("pointermove", e => {
      if (!dragging) return;
      const dx = e.clientX - lastX; lastX = e.clientX;
      vel = dx * .6; rot += vel; render();
    });
    const end = () => { dragging = false; idle = 0; };
    host.addEventListener("pointerup", end); host.addEventListener("pointercancel", end);
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(host);
    render(); requestAnimationFrame(loop);

    return {
      texW, H,
      setTexture(url) { mug.style.setProperty("--tex", `url("${url}")`); }
    };
  }

  function fitFont(c, text, weight, family, size, maxW) {
    c.font = `${weight} ${size}px ${family}`;
    while (c.measureText(text).width > maxW && size > 10) { size -= 2; c.font = `${weight} ${size}px ${family}`; }
    return size;
  }

  /* Monta a arte que embrulha a caneca */
  function composeTexture(mugInfo, { img = null, text = "", color = "#0d0f2b", placeholder = false } = {}) {
    const k = 2, W = Math.round(mugInfo.texW * k), H = mugInfo.H * k;
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const c = cv.getContext("2d");
    c.fillStyle = color; c.fillRect(0, 0, W, H);
    const gap = W * .07; // espaço perto da alça
    if (img) {
      const aw = W - gap * 2, ah = H, r = Math.max(aw / img.width, ah / img.height);
      const iw = img.width * r, ih = img.height * r;
      c.save(); c.beginPath(); c.rect(gap, 0, aw, ah); c.clip();
      c.drawImage(img, gap + (aw - iw) / 2, (ah - ih) / 2, iw, ih); c.restore();
    } else if (placeholder) {
      const g = c.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#00f0ff"); g.addColorStop(.5, "#7b5cff"); g.addColorStop(1, "#ff2bd6");
      c.fillStyle = g; c.fillRect(gap, 0, W - gap * 2, H);
      c.strokeStyle = "rgba(255,255,255,.18)"; c.lineWidth = 2;
      for (let x = gap; x < W - gap; x += 28) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
      for (let y = 0; y < H; y += 28) { c.beginPath(); c.moveTo(gap, y); c.lineTo(W - gap, y); c.stroke(); }
      c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
      fitFont(c, L.nome, "800", "Orbitron, sans-serif", H * .13, W * .26);
      c.fillText(L.nome, W / 2, H * .42);
      c.font = `500 ${H * .07}px "Space Grotesk", sans-serif`;
      c.fillText("SUA FOTO AQUI", W / 2, H * .6);
    }
    if (text) {
      c.textAlign = "center"; c.textBaseline = "alphabetic";
      const size = fitFont(c, text, "800", "Orbitron, sans-serif", H * .12, W * .28);
      c.lineWidth = size * .18; c.strokeStyle = "rgba(0,0,0,.75)"; c.lineJoin = "round";
      c.strokeText(text, W / 2, H * .9); c.fillStyle = "#fff"; c.fillText(text, W / 2, H * .9);
    }
    return cv.toDataURL("image/jpeg", .9);
  }

  const heroMug = createMug($("#heroMug"), { start: -25 });
  const simMug = createMug($("#simMug"), { auto: .2, start: 0 });
  const paintHero = () => heroMug.setTexture(composeTexture(heroMug, { placeholder: true }));
  paintHero();
  if (document.fonts) document.fonts.ready.then(() => { paintHero(); paintSim(); });

  /* ---------- Simulador ---------- */
  const sim = { img: null, text: "", color: "#ffffff" };
  const colors = ["#ffffff", "#0d0f2b", "#00f0ff", "#ff2bd6", "#b4ff00", "#ffb800", "#ff3d3d"];
  const sw = $("#simColors");
  sw.innerHTML = colors.map(c => `<button type="button" class="swatch" style="background:${c}" data-c="${c}" aria-label="Cor ${c}" aria-pressed="${c === sim.color}"></button>`).join("");
  sw.addEventListener("click", e => {
    const b = e.target.closest(".swatch"); if (!b) return;
    sim.color = b.dataset.c; $$(".swatch", sw).forEach(x => x.setAttribute("aria-pressed", x === b)); paintSim();
  });
  function paintSim() { simMug.setTexture(composeTexture(simMug, { ...sim, placeholder: !sim.img && !sim.text })); }
  $("#simText").addEventListener("input", e => { sim.text = e.target.value.trim(); paintSim(); });
  $("#simFile").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => { sim.img = im; paintSim(); toast("Foto aplicada! Gire a caneca 👆"); };
    im.onerror = () => toast("Não consegui abrir essa imagem.");
    im.src = url;
  });
  paintSim();
  $("#simAdd").addEventListener("click", () => {
    const base = byId["caneca-branca"] || L.produtos[0];
    const note = ["Arte do simulador 3D", sim.text && `texto "${sim.text}"`, sim.img && "vou enviar a foto"].filter(Boolean).join(", ");
    addToCart(base.id, 1, note);
  });

  /* ---------- Catálogo ---------- */
  let cat = "todos", query = "";
  const chips = $("#chips"), grid = $("#grid");
  chips.innerHTML = L.categorias.map(c => `<button class="chip" role="tab" data-cat="${esc(c.id)}" aria-selected="${c.id === cat}">${esc(c.nome)}</button>`).join("");
  chips.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    cat = b.dataset.cat; $$(".chip", chips).forEach(x => x.setAttribute("aria-selected", x === b)); renderGrid();
  });
  const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  $("#search").addEventListener("input", e => { query = norm(e.target.value.trim()); renderGrid(); });

  function renderGrid() {
    const list = L.produtos.filter(p => (cat === "todos" || p.categoria === cat) && (!query || norm(p.nome + " " + p.descricao).includes(query)));
    grid.innerHTML = list.map(p => {
      const from = Math.min(...p.precos.map(t => t.preco));
      return `<article class="card reveal" data-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.nome)}, a partir de ${brl(from)}">
        <div class="card-inner">
          <div class="card-img"><img src="${esc(p.img)}" alt="" loading="lazy">${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}</div>
          <div class="card-body"><h3>${esc(p.nome)}</h3><p class="from">a partir de<strong>${brl(from)}</strong></p></div>
        </div>
        <span class="card-add" aria-hidden="true">+</span>
      </article>`;
    }).join("");
    $("#empty").hidden = list.length > 0;
    $$(".reveal", grid).forEach((el, i) => { el.style.transitionDelay = `${Math.min(i, 8) * 50}ms`; revealObs.observe(el); });
  }
  grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openProduct(c.dataset.id); });
  grid.addEventListener("keydown", e => { const c = e.target.closest(".card"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProduct(c.dataset.id); } });
  // efeito 3D ao passar o mouse
  grid.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const c = e.target.closest(".card"); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.setProperty("--ry", `${x * 14}deg`); c.style.setProperty("--rx", `${-y * 14}deg`);
  });
  grid.addEventListener("pointerout", e => { const c = e.target.closest(".card"); if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); } });

  /* ---------- Portfólio ---------- */
  $("#gallery").innerHTML = L.portfolio.map(w => `<figure class="reveal"><img src="${esc(w.img)}" alt="${esc(w.titulo)}" loading="lazy"><figcaption>${esc(w.titulo)}</figcaption></figure>`).join("");

  /* ---------- Bottom sheets ---------- */
  const backdrop = $("#backdrop");
  let openSheet = null, lastFocus = null;
  function showSheet(el) {
    if (openSheet) openSheet.hidden = true;
    lastFocus = document.activeElement;
    openSheet = el; el.hidden = false; backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    el.scrollTop = 0; $(".sheet-close", el).focus({ preventScroll: true });
    if (location.hash !== "#sheet") history.pushState({ sheet: 1 }, "", "#sheet");
  }
  function hideSheet(fromPop) {
    if (!openSheet) return;
    openSheet.hidden = true; openSheet = null; backdrop.hidden = true; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus({ preventScroll: true });
    if (!fromPop && history.state && history.state.sheet) history.back();
  }
  backdrop.addEventListener("click", () => hideSheet());
  $$("[data-close]").forEach(b => b.addEventListener("click", () => hideSheet()));
  addEventListener("popstate", () => hideSheet(true)); // botão voltar do celular fecha a folha
  addEventListener("keydown", e => { if (e.key === "Escape") hideSheet(); });
  // arrastar para baixo para fechar
  $$(".sheet").forEach(s => {
    let y0 = null;
    s.addEventListener("touchstart", e => { y0 = s.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
    s.addEventListener("touchmove", e => { if (y0 == null) return; const d = e.touches[0].clientY - y0; if (d > 0) s.style.transform = `translateY(${d}px)`; }, { passive: true });
    s.addEventListener("touchend", e => {
      if (y0 == null) return; const d = e.changedTouches[0].clientY - y0; y0 = null;
      s.style.transform = ""; if (d > 120) hideSheet();
    });
  });

  /* ---------- Folha do produto ---------- */
  let cur = null;
  const qtyEl = $("#psQty");
  function openProduct(id) {
    cur = byId[id]; if (!cur) return;
    $("#psImg").src = cur.img; $("#psImg").alt = cur.nome;
    $("#psTag").textContent = cur.tag || "";
    $("#psName").textContent = cur.nome;
    $("#psDesc").textContent = cur.descricao;
    $("#psDetails").innerHTML = (cur.detalhes || []).map(d => `<li>${esc(d)}</li>`).join("");
    $("#psTiers").innerHTML = tiersOf(cur).map(t => `<button type="button" class="tier" data-min="${t.min}"><small>${t.min === 1 ? "1+ un" : t.min + "+ un"}</small><b>${brl(t.preco)}</b></button>`).join("");
    qtyEl.value = 1; $("#psNote").value = "";
    updatePrice(); showSheet($("#productSheet"));
  }
  function updatePrice() {
    let q = Math.max(1, Math.min(9999, parseInt(qtyEl.value, 10) || 1));
    const u = unitPrice(cur, q), base = tiersOf(cur)[0].preco;
    $("#psUnit").textContent = `${q} × ${brl(u)}`;
    $("#psTotal").textContent = brl(u * q);
    $("#psSave").textContent = u < base ? `⚡ Você economiza ${brl((base - u) * q)} (${Math.round((1 - u / base) * 100)}% off)` : nextTierHint(q);
    let on = null; for (const t of tiersOf(cur)) if (q >= t.min) on = t.min;
    $$(".tier", $("#psTiers")).forEach(b => b.classList.toggle("on", +b.dataset.min === on));
    return q;
  }
  function nextTierHint(q) {
    const n = tiersOf(cur).find(t => t.min > q);
    return n ? `A partir de ${n.min} un. sai ${brl(n.preco)} cada.` : "";
  }
  $$("[data-step]").forEach(b => b.addEventListener("click", () => { qtyEl.value = Math.max(1, (parseInt(qtyEl.value, 10) || 1) + +b.dataset.step); updatePrice(); }));
  qtyEl.addEventListener("input", updatePrice);
  $("#psTiers").addEventListener("click", e => { const t = e.target.closest(".tier"); if (t) { qtyEl.value = t.dataset.min; updatePrice(); } });
  $("#psAdd").addEventListener("click", () => { const q = updatePrice(); addToCart(cur.id, q, $("#psNote").value.trim()); hideSheet(); });

  /* ---------- Orçamento (carrinho) ---------- */
  let cart = store.get("orcamento", []).filter(i => byId[i.id]);
  function saveCart() { store.set("orcamento", cart); renderBadge(); }
  function renderBadge() {
    const n = cart.reduce((s, i) => s + i.q, 0), b = $("#cartCount");
    b.hidden = n === 0; b.textContent = n > 99 ? "99+" : n;
    b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  }
  function addToCart(id, q, note = "") {
    const ex = cart.find(i => i.id === id && i.note === note);
    if (ex) ex.q += q; else cart.push({ id, q, note });
    saveCart(); toast(`✓ ${byId[id].nome} adicionado`);
    if (navigator.vibrate) navigator.vibrate(15);
  }
  function renderCart() {
    const list = $("#cartList");
    if (!cart.length) {
      list.innerHTML = `<p class="cart-empty">Seu orçamento está vazio.<br>Escolha algo no catálogo ✨</p>`;
    } else {
      list.innerHTML = cart.map((i, k) => {
        const p = byId[i.id], u = unitPrice(p, i.q);
        return `<div class="cart-item">
          <img src="${esc(p.img)}" alt="">
          <div><h4>${esc(p.nome)}</h4><p>${brl(u)} / un${i.note ? " · " + esc(i.note) : ""}</p>
            <div class="mini"><button data-k="${k}" data-d="-1" aria-label="Menos">−</button><span>${i.q}</span><button data-k="${k}" data-d="1" aria-label="Mais">+</button></div></div>
          <div><div class="price">${brl(u * i.q)}</div><button class="rm" data-rm="${k}">remover</button></div>
        </div>`;
      }).join("");
    }
    $("#cartTotal").textContent = brl(total());
    $("#cartSend").disabled = !cart.length;
  }
  const total = () => cart.reduce((s, i) => s + unitPrice(byId[i.id], i.q) * i.q, 0);
  $("#cartList").addEventListener("click", e => {
    const d = e.target.closest("[data-d]"), r = e.target.closest("[data-rm]");
    if (d) { const it = cart[+d.dataset.k]; it.q = Math.max(1, it.q + +d.dataset.d); }
    else if (r) cart.splice(+r.dataset.rm, 1);
    else return;
    saveCart(); renderCart();
  });
  $("#cartBtn").addEventListener("click", () => { renderCart(); showSheet($("#cartSheet")); });
  $("#cartSend").addEventListener("click", () => {
    const lines = cart.map(i => {
      const p = byId[i.id], u = unitPrice(p, i.q);
      return `• ${i.q}x ${p.nome} — ${brl(u)}/un = ${brl(u * i.q)}${i.note ? `\n   ↳ ${i.note}` : ""}`;
    });
    const msg = `Olá, ${L.nome}! 👋 Montei este orçamento pelo site:\n\n${lines.join("\n")}\n\n*Total estimado: ${brl(total())}*\n\nPodemos conversar sobre a arte?`;
    window.open(wppLink(msg), "_blank", "noopener");
  });
  renderBadge(); $("#cartCount").classList.remove("bump");

  /* ---------- Revelar ao rolar + nav ativa ---------- */
  const revealObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach(el => revealObs.observe(el));
  renderGrid();
  const navLinks = $$("[data-nav]");
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.dataset.nav === e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["inicio", "catalogo", "simular"].forEach(id => secObs.observe(document.getElementById(id)));

  /* ---------- App instalável (PWA) ---------- */
  let deferred = null;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; $("#installBtn").hidden = false; });
  $("#installBtn").addEventListener("click", async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $("#installBtn").hidden = true; });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
