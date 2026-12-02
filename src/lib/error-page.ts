export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>No fue posible cargar esta página · QiA Consulting Group</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <style>
      body { font: 15px/1.6 system-ui, -apple-system, sans-serif; background: #0E1523; color: #F6F4EF; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 30rem; width: 100%; text-align: center; padding: 2.5rem 2rem; border: 1px solid rgba(213, 175, 99, 0.3); border-radius: 1rem; background: #131B2E; }
      .eyebrow { font-size: 0.72rem; letter-spacing: 0.22em; text-transform: uppercase; color: #D5AF63; margin: 0 0 0.75rem; }
      h1 { font-family: Georgia, serif; font-size: 1.5rem; margin: 0 0 0.75rem; color: #F6F4EF; }
      p { color: rgba(246, 244, 239, 0.75); margin: 0 0 1.75rem; }
      .actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.65rem 1.35rem; border-radius: 999px; font: inherit; font-size: 0.875rem; font-weight: 500; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #D5AF63; color: #0E1523; }
      .secondary { background: transparent; color: #F6F4EF; border-color: rgba(246, 244, 239, 0.28); }
    </style>
  </head>
  <body>
    <div class="card">
      <p class="eyebrow">QiA Consulting Group</p>
      <h1>No fue posible cargar esta página</h1>
      <p>Ocurrió un inconveniente temporal al procesar su solicitud. Puede intentar de nuevo o regresar al inicio.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Intentar de nuevo</button>
        <a class="secondary" href="/">Volver al inicio</a>
      </div>
    </div>
  </body>
</html>`;
}
