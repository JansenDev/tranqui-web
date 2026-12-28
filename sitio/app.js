{
  // Demo: el interruptor quita y pone los anuncios de la app de ejemplo.
  const demo = document.getElementById("demo"), interruptor = document.getElementById("interruptor");
  const poner = (activo) => {
    demo.classList.toggle("activo", activo);
    interruptor.setAttribute("aria-checked", activo);
    document.getElementById("estado").textContent = activo ? "Bloqueo activo" : "Bloqueo apagado";
  };
  let muestra;
  interruptor.addEventListener("click", () => {
    clearTimeout(muestra);
    poner(!demo.classList.contains("activo"));
  });
  // Empieza con anuncios y se enciende solo una vez, para que se entienda sin tocar nada.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    poner(false);
    const visto = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      visto.disconnect();
      if (!demo.classList.contains("activo")) muestra = setTimeout(poner, 2200, true);
    }, { threshold: .5 });
    visto.observe(demo);
  }

  // El enlace ya apunta al último release; esto solo añade la versión, la fecha y el tamaño.
  fetch("https://api.github.com/repos/JansenDev/tranqui-web/releases/latest")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((r) => {
      const fecha = new Date(r.published_at).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
      const apk = r.assets.find((a) => a.name === "Tranqui.apk");
      const peso = apk ? ` ${(apk.size / 1048576).toLocaleString("es", { maximumFractionDigits: 1 })} MB.` : "";
      document.getElementById("version").textContent = `Versión ${r.tag_name.replace(/^v/, "")}, del ${fecha}.${peso} Gratis. Para Android 8 o posterior.`;
    })
    .catch(() => {});
}
