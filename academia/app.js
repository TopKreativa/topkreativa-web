/* Academia Top Kreativa — app de una página (rutas con #) */
(function () {
  "use strict";
  var API = "https://eprqklkltrevtrvfhcnt.supabase.co/functions/v1/academia";
  var KEY = "tk_academia_token";
  var WA = "56938740153";
  var CURSOS = window.CURSOS || [];
  var S = { token: null, alumno: null, progreso: {}, certificados: [], cargado: false };
  var $app = document.getElementById("app");

  // ---------- utilidades ----------
  function ls(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(t) { var el = document.getElementById("toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("on"); }, 2600); }
  function api(ruta, datos, metodo) {
    var h = { "content-type": "application/json" };
    if (S.token) h.authorization = "Bearer " + S.token;
    return fetch(API + ruta, { method: metodo || (datos ? "POST" : "GET"), headers: h, body: datos ? JSON.stringify(datos) : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j._status = r.status; return j; }); })
      .catch(function () { return { error: "Sin conexión. Revisa tu internet e intenta de nuevo.", _status: 0 }; });
  }
  function curso(id) { for (var i = 0; i < CURSOS.length; i++) if (CURSOS[i].id === id) return CURSOS[i]; return null; }
  function hechas(id) { return (S.progreso[id] || []).slice().sort(function (a, b) { return a - b; }); }
  function cert(id) { for (var i = 0; i < S.certificados.length; i++) if (S.certificados[i].curso === id) return S.certificados[i]; return null; }
  function pct(c) { return Math.round(hechas(c.id).length / c.lecciones.length * 100); }
  function fecha(s) { try { return new Date(s).toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return ""; } }
  function ir(h) { if (location.hash === h) render(); else location.hash = h; }

  var ICON = {
    finanzas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/><path d="M16 7h4v4"/></svg>',
    gestion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
    ia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/><path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/><path d="M5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6z"/></svg>',
    digital: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>'
  };
  function icono(c, size) {
    return '<span class="ico" style="background:' + c.color + '1A;color:' + c.color + (size ? ';width:' + size + 'px;height:' + size + 'px' : '') + '">' + (ICON[c.icono] || "") + "</span>";
  }

  // ---------- sesión ----------
  function cargar() {
    S.token = ls(KEY);
    if (!S.token) { S.cargado = true; return Promise.resolve(); }
    return api("/yo").then(function (r) {
      if (r._status === 401) { S.token = null; ls(KEY, null); }
      else if (!r.error) { S.alumno = r.alumno; S.progreso = r.progreso || {}; S.certificados = r.certificados || []; }
      S.cargado = true;
    });
  }
  function entrar(r) {
    S.token = r.token; ls(KEY, r.token); S.alumno = r.alumno;
    return cargar().then(function () {
      var vuelta = sessionStorage_get("tk_volver");
      sessionStorage_set("tk_volver", null);
      if (vuelta && vuelta.charAt(0) === "/") { location.href = vuelta; return; }
      ir(vuelta || "#/");
    });
  }
  function sessionStorage_get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sessionStorage_set(k, v) { try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} }
  function salir() { api("/salir", {}).then(function () { S.token = null; S.alumno = null; S.progreso = {}; S.certificados = []; ls(KEY, null); ir("#/"); }); }
  function pedirIngreso(volver) { sessionStorage_set("tk_volver", volver); ir("#/registro"); }

  function nav() {
    var n = document.getElementById("nav-r");
    if (S.alumno) n.innerHTML = '<span class="chip"><span class="dot"></span>' + esc(S.alumno.nombre) + '</span><button class="btn btn-light btn-sm" id="b-salir">Salir</button>';
    else n.innerHTML = '<a class="chip" href="#/ingresar">Ingresar</a><a class="btn btn-dark btn-sm" href="#/registro">Inscríbete gratis</a>';
    var b = document.getElementById("b-salir"); if (b) b.onclick = salir;
  }

  // ---------- vistas ----------
  function vInicio() {
    var tot = 0; CURSOS.forEach(function (c) { tot += c.lecciones.length; });
    var h = '<section class="hero up"><div class="hero-in">' +
      '<div class="kicker">Academia Top Kreativa · Gratis</div>' +
      '<h1>Ordena tu negocio en lecciones de cinco minutos.</h1>' +
      '<p>Cursos cortos y prácticos para dueños de pymes en Chile: finanzas, gestión, inteligencia artificial y presencia digital. Con ejemplos en pesos, una tarea en cada lección y certificado al aprobar.</p>' +
      '<div class="row-btns">' + (S.alumno ? '<a class="btn btn-light" href="#cursos">Seguir con mis cursos</a>' : '<a class="btn btn-light" href="#/registro">Inscríbete gratis</a><a class="btn" style="background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.16)" href="#/ingresar">Ya tengo cuenta</a>') + '</div>' +
      '<div class="hero-stats"><div><b>' + CURSOS.length + '</b><span>cursos</span></div><div><b>' + tot + '</b><span>lecciones de 5 min</span></div><div><b>$0</b><span>siempre gratis</span></div><div><b>Certificado</b><span>al aprobar cada curso</span></div></div>' +
      '</div></section>';
    h += '<section class="sec" id="cursos"><div class="sec-h"><div><div class="kicker">Cursos</div><h2>Elige por dónde empezar.</h2></div><p>Cada curso termina con una prueba corta. Si apruebas, recibes tu certificado de Top Kreativa con un código para verificarlo.</p></div><div class="grid">';
    CURSOS.forEach(function (c, i) {
      var p = pct(c), ct = cert(c.id);
      var estado = ct ? '<span class="badge ok">✓ Certificado</span>' : (p === 100 ? '<span class="badge go">Prueba pendiente</span>' : (p > 0 ? '<span class="estado">' + hechas(c.id).length + ' de ' + c.lecciones.length + ' lecciones</span>' : '<span class="estado">' + c.lecciones.length + ' lecciones</span>'));
      var mins = 0; c.lecciones.forEach(function (l) { mins += l.min; });
      h += '<a class="card curso up" style="animation-delay:' + (i * 0.08) + 's" href="#/curso/' + c.id + '">' +
        '<div class="curso-top">' + icono(c) + '<div><h3>' + esc(c.titulo) + '</h3><div class="meta">' + c.lecciones.length + ' lecciones · ' + mins + ' min · prueba final</div></div></div>' +
        '<p>' + esc(c.resumen) + '</p>' +
        '<div class="bar"><i style="width:' + p + '%;background:' + c.color + '"></i></div>' +
        '<div class="curso-foot">' + estado + '<span class="btn btn-dark btn-sm">' + (ct ? "Ver curso" : p > 0 ? "Continuar" : "Empezar") + '</span></div></a>';
    });
    h += '</div>';
    h += '<div class="duo"><div class="dark-card"><div class="kicker">Diagnóstico gratis · 4 minutos</div><h3>¿Cómo está tu negocio de verdad?</h3><p>22 preguntas simples y un puntaje de 0 a 100 en finanzas, IA, presencia digital y gestión, con lo que conviene arreglar primero.</p><div style="margin-top:20px"><a class="btn btn-light" href="/diagnostico/">Hacer el diagnóstico</a></div></div>' +
      '<div class="card" style="padding:28px"><div class="kicker">Cómo funciona</div><div class="steps"><div class="step"><div class="n">1</div><h4>Te inscribes</h4><p>Gratis, en un minuto.</p></div><div class="step"><div class="n">2</div><h4>Avanzas a tu ritmo</h4><p>Tu avance queda guardado.</p></div><div class="step"><div class="n">3</div><h4>Te certificas</h4><p>Aprueba la prueba final.</p></div></div></div></div>';
    if (S.alumno && S.certificados.length) {
      h += '<div class="sec-h" style="margin-top:40px"><div><div class="kicker">Tus certificados</div></div></div><div class="certs">';
      S.certificados.forEach(function (ct) {
        var c = curso(ct.curso) || { titulo: ct.curso };
        h += '<a class="card cert-mini" href="/academia/certificado/?c=' + esc(ct.codigo) + '" target="_blank" rel="noopener"><b>' + esc(c.titulo) + '</b><span>' + esc(ct.codigo) + ' · ' + fecha(ct.emitido_en) + '</span><span style="color:var(--accent);font-family:var(--sans);font-weight:600">Ver y descargar →</span></a>';
      });
      h += '</div>';
    }
    h += '</section>';
    $app.innerHTML = h;
  }

  var RUBROS = ["Comercio o tienda", "Restaurante o comida", "Lavandería", "Salud o estética", "Taller o automotriz", "Construcción", "Educación", "Turismo u hotelería", "Servicios profesionales", "Transporte", "Otro"];
  var CARGOS = ["Dueño o dueña", "Socio", "Gerente", "Administración o finanzas", "Ventas o marketing", "Trabajador", "Estudiante", "Otro"];
  var REGIONES = ["Arica y Parinacota", "Tarapacá", "Antofagasta", "Atacama", "Coquimbo", "Valparaíso", "Metropolitana", "O'Higgins", "Maule", "Ñuble", "Biobío", "La Araucanía", "Los Ríos", "Los Lagos", "Aysén", "Magallanes", "Fuera de Chile"];
  var TRAB = ["Solo yo", "2 a 5", "6 a 10", "11 a 50", "Más de 50"];
  var VENTAS = ["Prefiero no decir", "Menos de $5 millones", "$5 a $20 millones", "$20 a $80 millones", "Más de $80 millones"];
  var ORIGEN = ["Instagram", "Facebook", "TikTok", "Google", "WhatsApp", "Recomendación", "Otro"];
  function sel(id, ops, ph) { return '<select id="' + id + '"><option value="">' + (ph || "Elige una opción") + '</option>' + ops.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select>'; }
  function campo(id, label, input, full, hint) { return '<div class="f' + (full ? " full" : "") + '" data-f="' + id + '"><label for="' + id + '">' + label + '</label>' + input + (hint ? '<span class="hint">' + hint + '</span>' : "") + '</div>'; }

  function rutValido(v) {
    var s = String(v || "").toUpperCase().replace(/[^0-9K]/g, ""); if (s.length < 2) return false;
    var c = s.slice(0, -1), dv = s.slice(-1); if (!/^\d{6,8}$/.test(c)) return false;
    var suma = 0, m = 2; for (var i = c.length - 1; i >= 0; i--) { suma += +c[i] * m; m = m === 7 ? 2 : m + 1; }
    var r = 11 - (suma % 11); return dv === (r === 11 ? "0" : r === 10 ? "K" : String(r));
  }
  function rutFormato(el) {
    var s = el.value.toUpperCase().replace(/[^0-9K]/g, ""); if (s.length < 2) return;
    var c = s.slice(0, -1), dv = s.slice(-1);
    el.value = c.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "-" + dv;
  }

  function vRegistro() {
    if (S.alumno) return ir("#/");
    $app.innerHTML = '<div class="form-wrap up"><div class="card form">' +
      '<div class="kicker acc">Inscripción gratis</div><h1>Crea tu cuenta en la Academia</h1><p class="lead">Con tu cuenta guardas tu avance, rindes las pruebas y recibes tus certificados.</p>' +
      '<div class="pasos"><i class="on" id="p1"></i><i id="p2"></i></div>' +
      '<div id="paso1"><div class="fgrid">' +
      campo("nombre", "Nombre", '<input id="nombre" autocomplete="given-name">') +
      campo("apellido", "Apellido", '<input id="apellido" autocomplete="family-name">') +
      campo("rut", "RUT", '<input id="rut" inputmode="text" placeholder="12.345.678-9">', false, "Va en tu certificado") +
      campo("telefono", "WhatsApp", '<input id="telefono" type="tel" autocomplete="tel" placeholder="9 1234 5678">') +
      campo("email", "Correo", '<input id="email" type="email" autocomplete="email">', true) +
      campo("clave", "Crea una clave", '<input id="clave" type="password" autocomplete="new-password">', true, "Mínimo 6 caracteres") +
      '</div><div class="err" id="err1"></div><div style="margin-top:20px"><button class="btn btn-dark btn-block" id="sig">Siguiente</button></div></div>' +
      '<div id="paso2" hidden><div class="fgrid">' +
      campo("empresa", "Nombre de tu negocio o empresa", '<input id="empresa" autocomplete="organization">', true) +
      campo("rubro", "Rubro", sel("rubro", RUBROS)) +
      campo("cargo", "Tu cargo", sel("cargo", CARGOS)) +
      campo("region", "Región", sel("region", REGIONES)) +
      campo("comuna", "Comuna", '<input id="comuna" autocomplete="address-level2">') +
      campo("trabajadores", "Personas que trabajan en el negocio", sel("trabajadores", TRAB)) +
      campo("ventas_mes", "Ventas al mes (opcional)", sel("ventas_mes", VENTAS, "Elige un rango")) +
      campo("rut_empresa", "RUT de la empresa (opcional)", '<input id="rut_empresa" placeholder="76.123.456-7">') +
      campo("origen", "¿Cómo nos conociste?", sel("origen", ORIGEN)) +
      campo("desafio", "¿Qué te gustaría mejorar en tu negocio? (opcional)", '<textarea id="desafio" placeholder="Ej: ordenar la cobranza, vender más por WhatsApp"></textarea>', true) +
      '</div>' +
      '<label class="check" id="chk-priv"><input type="checkbox" id="acepta_privacidad"> <span>Acepto la <a href="/privacidad/" target="_blank" rel="noopener">política de privacidad</a> y que TOPKREATIVA SpA trate mis datos para darme acceso a la Academia y emitir mis certificados.</span></label>' +
      '<label class="check"><input type="checkbox" id="acepta_comunicaciones"> <span>Quiero recibir por correo o WhatsApp contenidos, cursos nuevos y propuestas de Top Kreativa. Puedo darme de baja cuando quiera.</span></label>' +
      '<div class="err" id="err2"></div><div class="row-btns" style="margin-top:20px"><button class="btn btn-light" id="atras">← Atrás</button><button class="btn btn-dark" style="flex:1" id="crear">Crear mi cuenta</button></div></div>' +
      '<p class="alt">¿Ya tienes cuenta? <a href="#/ingresar">Ingresa aquí</a></p></div></div>';
    var g = function (id) { return document.getElementById(id); };
    g("rut").addEventListener("blur", function () { rutFormato(g("rut")); });
    g("rut_empresa").addEventListener("blur", function () { rutFormato(g("rut_empresa")); });
    function marca(ids) {
      document.querySelectorAll(".f").forEach(function (f) { f.classList.toggle("bad", ids.indexOf(f.dataset.f) >= 0); });
      g("chk-priv").classList.toggle("bad", ids.indexOf("acepta_privacidad") >= 0);
    }
    function err(n, t) { var e = g("err" + n); e.textContent = t || ""; e.style.display = t ? "block" : "none"; }
    g("sig").onclick = function () {
      var bad = [];
      if (g("nombre").value.trim().length < 2) bad.push("nombre");
      if (g("apellido").value.trim().length < 2) bad.push("apellido");
      if (!rutValido(g("rut").value)) bad.push("rut");
      if (g("telefono").value.replace(/\D/g, "").length < 8) bad.push("telefono");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g("email").value.trim())) bad.push("email");
      if (g("clave").value.length < 6) bad.push("clave");
      marca(bad);
      if (bad.length) return err(1, bad.indexOf("rut") >= 0 ? "Revisa los datos marcados. El RUT no es válido." : "Revisa los datos marcados.");
      err(1); g("paso1").hidden = true; g("paso2").hidden = false; g("p2").classList.add("on"); window.scrollTo(0, 0);
    };
    g("atras").onclick = function () { g("paso1").hidden = false; g("paso2").hidden = true; g("p2").classList.remove("on"); };
    g("crear").onclick = function () {
      var bad = [];
      ["empresa", "rubro", "cargo", "region", "comuna", "trabajadores", "origen"].forEach(function (k) { if (!g(k).value.trim()) bad.push(k); });
      if (g("rut_empresa").value.trim() && !rutValido(g("rut_empresa").value)) bad.push("rut_empresa");
      if (!g("acepta_privacidad").checked) bad.push("acepta_privacidad");
      marca(bad);
      if (bad.length) return err(2, bad.indexOf("acepta_privacidad") >= 0 && bad.length === 1 ? "Para crear tu cuenta debes aceptar la política de privacidad." : "Completa los datos marcados.");
      var d = {}; ["nombre", "apellido", "rut", "email", "telefono", "clave", "empresa", "rubro", "cargo", "region", "comuna", "trabajadores", "ventas_mes", "rut_empresa", "origen", "desafio"].forEach(function (k) { d[k] = g(k).value.trim(); });
      d.acepta_privacidad = g("acepta_privacidad").checked; d.acepta_comunicaciones = g("acepta_comunicaciones").checked;
      d.utm = {}; try { var q = new URLSearchParams(location.search); ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid", "gclid"].forEach(function (k) { if (q.get(k)) d.utm[k] = q.get(k); }); } catch (e) {}
      var b = g("crear"); b.disabled = true; b.textContent = "Creando tu cuenta…";
      api("/registro", d).then(function (r) {
        b.disabled = false; b.textContent = "Crear mi cuenta";
        if (r.token) { toast("¡Bienvenido a la Academia, " + r.alumno.nombre + "!"); return entrar(r); }
        var campos = r.campos || [];
        var en1 = campos.filter(function (c) { return ["nombre", "apellido", "rut", "telefono", "email", "clave"].indexOf(c) >= 0; });
        marca(campos);
        if (en1.length) { g("atras").onclick(); err(1, r.error || "Revisa los datos."); } else err(2, r.error || "No se pudo crear la cuenta.");
      });
    };
  }

  function vIngresar() {
    if (S.alumno) return ir("#/");
    $app.innerHTML = '<div class="form-wrap up"><div class="card form"><div class="kicker acc">Academia Top Kreativa</div><h1>Ingresa a tu cuenta</h1><p class="lead">Sigue tus cursos donde los dejaste.</p>' +
      '<div class="fgrid">' + campo("email", "Correo", '<input id="email" type="email" autocomplete="email">', true) + campo("clave", "Clave", '<input id="clave" type="password" autocomplete="current-password">', true) + '</div>' +
      '<div class="err" id="err"></div><div style="margin-top:20px"><button class="btn btn-dark btn-block" id="ok">Ingresar</button></div>' +
      '<p class="alt">¿No tienes cuenta? <a href="#/registro">Inscríbete gratis</a><br>¿Olvidaste tu clave? <a href="https://wa.me/' + WA + '?text=' + encodeURIComponent("Hola, olvidé mi clave de la Academia Top Kreativa. Mi correo es: ") + '" target="_blank" rel="noopener">Escríbenos por WhatsApp</a></p></div></div>';
    var g = function (id) { return document.getElementById(id); };
    function go() {
      var b = g("ok"); b.disabled = true;
      api("/ingresar", { email: g("email").value.trim(), clave: g("clave").value }).then(function (r) {
        b.disabled = false;
        if (r.token) return entrar(r);
        var e = g("err"); e.textContent = r.error || "No se pudo ingresar."; e.style.display = "block";
      });
    }
    g("ok").onclick = go; g("clave").addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
  }

  function vCurso(id) {
    var c = curso(id); if (!c) return ir("#/");
    if (!S.alumno) return pedirIngreso("#/curso/" + id);
    var hs = hechas(id), ct = cert(id), p = pct(c), todas = hs.length === c.lecciones.length;
    var sig = 1; for (var i = 1; i <= c.lecciones.length; i++) if (hs.indexOf(i) < 0) { sig = i; break; }
    var h = '<section class="sec up" style="margin-top:20px"><div class="card curso-head">' + icono(c, 64) +
      '<div><div class="kicker">Curso · ' + c.lecciones.length + ' lecciones</div><h1>' + esc(c.titulo) + '</h1><p class="muted" style="margin-top:6px;line-height:1.5">' + esc(c.resumen) + '</p>' +
      '<div style="display:flex;align-items:center;gap:12px;margin-top:14px"><div class="bar" style="flex:1"><i style="width:' + p + '%;background:' + c.color + '"></i></div><span class="estado">' + p + '%</span></div></div>' +
      (ct ? '<a class="btn btn-green" href="/academia/certificado/?c=' + esc(ct.codigo) + '" target="_blank" rel="noopener">Ver certificado</a>' : todas ? '<a class="btn btn-accent" href="#/curso/' + id + '/prueba">Rendir la prueba</a>' : '<a class="btn btn-dark" href="#/curso/' + id + '/' + sig + '">' + (hs.length ? "Continuar" : "Empezar") + '</a>') +
      '</div><div class="lista">';
    c.lecciones.forEach(function (l, i) {
      var n = i + 1, ok = hs.indexOf(n) >= 0;
      h += '<a class="card item' + (ok ? " hecha" : "") + '" href="#/curso/' + id + '/' + n + '"><span class="n">' + (ok ? "✓" : n) + '</span><span class="t">' + esc(l.t) + '</span><span class="m">' + l.min + ' min</span></a>';
    });
    h += '<a class="card item' + (ct ? " hecha" : todas ? "" : " bloq") + '" href="' + (todas ? "#/curso/" + id + "/prueba" : "javascript:void 0") + '" id="it-prueba"><span class="n">' + (ct ? "✓" : "★") + '</span><span class="t">Prueba final y certificado</span><span class="m">' + (ct ? "Aprobada" : todas ? "5 preguntas" : "Termina las lecciones") + '</span></a>';
    h += '</div></section>';
    $app.innerHTML = h;
    var ip = document.getElementById("it-prueba"); if (!todas) ip.onclick = function (e) { e.preventDefault(); toast("Termina todas las lecciones para rendir la prueba"); };
  }

  function vLeccion(id, n) {
    var c = curso(id); if (!c) return ir("#/");
    if (!S.alumno) return pedirIngreso("#/curso/" + id + "/" + n);
    var l = c.lecciones[n - 1]; if (!l) return ir("#/curso/" + id);
    var ok = hechas(id).indexOf(n) >= 0, ult = n === c.lecciones.length;
    var tk = "tk_tareas_" + id + "_" + n, marcadas = {};
    try { marcadas = JSON.parse(ls(tk) || "{}") || {}; } catch (e) {}
    var h = '<div class="leccion up"><div class="card lec"><div class="top">' + icono(c, 40) + '<a href="#/curso/' + id + '" class="chip">' + esc(c.titulo) + '</a><span class="chip">Lección ' + n + ' de ' + c.lecciones.length + ' · ' + l.min + ' min</span></div>' +
      '<h1>' + esc(l.t) + '</h1>' + l.html +
      '<div class="tarea"><div class="lbl">Tarea de hoy</div>' + l.tareas.map(function (t, i) { return '<label><input type="checkbox" data-t="' + i + '"' + (marcadas[i] ? " checked" : "") + '> ' + esc(t) + '</label>'; }).join("") + '</div>' +
      '</div><div class="lec-nav">' + (n > 1 ? '<a class="btn btn-light" href="#/curso/' + id + '/' + (n - 1) + '">← Anterior</a>' : '<a class="btn btn-light" href="#/curso/' + id + '">← Curso</a>') +
      '<button class="btn ' + (ok ? "btn-light" : "btn-dark") + '" id="hecha">' + (ok ? (ult ? "Ir a la prueba final →" : "Siguiente lección →") : (ult ? "Terminar e ir a la prueba →" : "Marcar como terminada y seguir →")) + '</button></div></div>';
    $app.innerHTML = h; window.scrollTo(0, 0);
    document.querySelectorAll("[data-t]").forEach(function (x) { x.onchange = function () { marcadas[x.dataset.t] = x.checked; ls(tk, JSON.stringify(marcadas)); }; });
    if (document.getElementById("cf")) calculadora();
    document.getElementById("hecha").onclick = function () {
      var destino = ult ? "#/curso/" + id + "/prueba" : "#/curso/" + id + "/" + (n + 1);
      if (ok) return ir(destino);
      var b = this; b.disabled = true;
      api("/leccion", { curso: id, leccion: n }).then(function (r) {
        b.disabled = false;
        if (r.error) { if (r._status === 401) { S.alumno = null; return pedirIngreso(location.hash); } return toast(r.error); }
        (S.progreso[id] = S.progreso[id] || []).push(n);
        toast("Lección terminada ✓"); ir(destino);
      });
    };
  }

  function vPrueba(id) {
    var c = curso(id); if (!c) return ir("#/");
    if (!S.alumno) return pedirIngreso("#/curso/" + id + "/prueba");
    if (hechas(id).length < c.lecciones.length) { toast("Termina todas las lecciones primero"); return ir("#/curso/" + id); }
    var resp = [];
    var h = '<div class="leccion up"><div class="card lec" style="padding-bottom:22px"><div class="top">' + icono(c, 40) + '<a href="#/curso/' + id + '" class="chip">' + esc(c.titulo) + '</a></div><h1>Prueba final</h1><p>' + c.quiz.length + ' preguntas. Apruebas con ' + Math.ceil(c.quiz.length * 0.8) + ' o más correctas. Si no apruebas, puedes repasar y volver a intentarlo.</p></div>';
    c.quiz.forEach(function (q, i) {
      h += '<div class="card q" id="q' + i + '"><div class="kicker">Pregunta ' + (i + 1) + '</div><h3>' + esc(q.p) + '</h3>' + q.o.map(function (o, j) { return '<button class="op" data-q="' + i + '" data-o="' + j + '" aria-pressed="false"><i></i>' + esc(o) + '</button>'; }).join("") + '</div>';
    });
    h += '<div class="err" id="err" style="margin-top:14px"></div><div style="margin-top:14px"><button class="btn btn-accent btn-block" id="enviar">Enviar respuestas</button></div><div id="res"></div></div>';
    $app.innerHTML = h; window.scrollTo(0, 0);
    document.querySelectorAll(".op").forEach(function (b) {
      b.onclick = function () {
        var qi = +b.dataset.q; resp[qi] = +b.dataset.o;
        document.querySelectorAll('.op[data-q="' + qi + '"]').forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      };
    });
    document.getElementById("enviar").onclick = function () {
      var e = document.getElementById("err");
      for (var i = 0; i < c.quiz.length; i++) if (resp[i] === undefined) { e.textContent = "Responde todas las preguntas (falta la " + (i + 1) + ")."; e.style.display = "block"; return; }
      e.style.display = "none";
      var b = this; b.disabled = true; b.textContent = "Revisando…";
      api("/prueba", { curso: id, respuestas: resp }).then(function (r) {
        b.disabled = false; b.textContent = "Enviar respuestas";
        if (r.error) { e.textContent = r.error; e.style.display = "block"; return; }
        (r.detalle || []).forEach(function (ok, i) { var q = document.getElementById("q" + i); q.classList.remove("bien", "mal"); q.classList.add(ok ? "bien" : "mal"); });
        var out = document.getElementById("res");
        if (r.aprobado) {
          S.certificados = S.certificados.filter(function (x) { return x.curso !== id; }).concat([{ codigo: r.certificado.codigo, curso: id, nota: r.certificado.nota, emitido_en: r.certificado.emitido_en }]);
          out.innerHTML = '<div class="card resultado"><div class="kicker acc">¡Aprobado!</div><div class="big">' + r.correctas + '/' + r.total + '</div><p class="muted" style="margin:8px 0 20px">Ya tienes tu certificado de «' + esc(c.titulo) + '».</p><div class="row-btns" style="justify-content:center"><a class="btn btn-green" href="/academia/certificado/?c=' + esc(r.certificado.codigo) + '" target="_blank" rel="noopener">Ver mi certificado</a><a class="btn btn-light" href="#/">Ir a mis cursos</a></div></div>';
          b.style.display = "none";
        } else {
          out.innerHTML = '<div class="card resultado"><div class="kicker">Casi</div><div class="big">' + r.correctas + '/' + r.total + '</div><p class="muted" style="margin:8px 0 20px">Necesitas ' + Math.ceil(r.total * 0.8) + ' correctas. Las preguntas en rojo están incorrectas: repasa y vuelve a intentarlo.</p><a class="btn btn-light" href="#/curso/' + id + '">Repasar lecciones</a></div>';
        }
        out.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    };
  }

  function calculadora() {
    function num(i) { return parseInt(String(document.getElementById(i).value).replace(/[^\d]/g, ""), 10) || 0; }
    function clp(n) { return "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
    function calc() {
      var cf = num("cf"), pv = num("pv"), cv = num("cv"), out = document.getElementById("calc-out"), m = pv - cv;
      if (!pv || !cf) { out.innerHTML = "Completa los tres campos."; return; }
      if (m <= 0) { out.innerHTML = "Con ese precio y ese costo variable <strong>pierdes plata en cada venta</strong>. Antes de vender más, hay que subir el precio o bajar el costo."; return; }
      var u = Math.ceil(cf / m);
      out.innerHTML = "Te quedan <b>" + clp(m) + "</b> por venta (" + Math.round(m / pv * 100) + "% de margen).<br>Para no perder necesitas vender <b>" + u.toLocaleString("es-CL") + "</b> al mes, unos <b>" + clp(u * pv) + "</b> sin IVA.";
    }
    ["cf", "pv", "cv"].forEach(function (i) { var el = document.getElementById(i); el.addEventListener("input", function () { var v = el.value.replace(/[^\d]/g, ""); el.value = v ? v.replace(/\B(?=(\d{3})+(?!\d))/g, ".") : ""; calc(); }); });
    calc();
  }

  // ---------- rutas ----------
  function render() {
    nav();
    var h = location.hash.replace(/^#/, "") || "/";
    if (h === "cursos") { vInicio(); var el = document.getElementById("cursos"); if (el) el.scrollIntoView(); return; }
    var m;
    if (h === "/" || h === "") return vInicio();
    if (h === "/registro") return vRegistro();
    if (h === "/ingresar") return vIngresar();
    if ((m = h.match(/^\/curso\/([a-z]+)\/prueba$/))) return vPrueba(m[1]);
    if ((m = h.match(/^\/curso\/([a-z]+)\/(\d+)$/))) return vLeccion(m[1], +m[2]);
    if ((m = h.match(/^\/curso\/([a-z]+)$/))) return vCurso(m[1]);
    vInicio();
  }
  window.addEventListener("hashchange", function () { render(); if (!/^#cursos/.test(location.hash)) window.scrollTo(0, 0); });
  try {
    var qv = new URLSearchParams(location.search).get("volver");
    if (qv && /^\/[a-z0-9\/?=&_-]*$/i.test(qv)) { sessionStorage_set("tk_volver", qv); history.replaceState(null, "", location.pathname + location.hash); }
  } catch (e) {}
  cargar().then(function () {
    var v = sessionStorage_get("tk_volver");
    if (S.alumno && v && v.charAt(0) === "/") { sessionStorage_set("tk_volver", null); location.href = v; return; }
    render();
  });
})();
