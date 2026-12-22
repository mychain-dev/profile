const server = Bun.serve({
  hostname: '127.0.0.1', port: Number(process.env.PORT ?? 5196),
  async fetch(request) {
    switch (new URL(request.url).pathname) {
      case '/': return new Response(`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
        <title>Profile preview</title><style>body{margin:0;font:14px system-ui;color-scheme:light dark;background:Canvas;color:CanvasText}
        header{text-align:center;padding:12px;background:#7387df20}</style>
        <header>Local preview · Changes last until reload. No data is published.</header><script type="module" src="/preview.js"></script>`, {headers:{'Content-Type':'text/html; charset=utf-8'}})
      case '/preview.js': {
        const build = await Bun.build({entrypoints:['./preview.ts'], target:'browser'})
        if (!build.success) throw new AggregateError(build.logs)
        return new Response(build.outputs[0])
      }
      default: return new Response(null, {status:404})
    }
  },
})
console.log('Profile preview', server.url.href)
