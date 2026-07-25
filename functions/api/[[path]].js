// Cloudflare Pages Functions 代理
// 解决：1) 后端仅支持 HTTP，HTTPS 页面请求被浏览器拦截（Mixed Content）
//      2) 跨域问题（前端与代理同域名，浏览器不触发跨域校验）
// 请求走向：浏览器(/api/xxx) -> cms-2tm.pages.dev/api/xxx -> 转发到 http://coderwhy.org/prod/xxx

// 处理 OPTIONS 预检请求
export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': '*',
      'Access-Control-Max-Age': '86400'
    }
  })
}

export async function onRequest({ request, params }) {
  const path = params.path.join('/')
  // 第三方后端基础地址（仅支持 HTTP，由 CF 服务端发起，不受浏览器 Mixed Content 限制）
  const upstreamBase = 'http://coderwhy.org/prod'
  const urlObj = new URL(request.url)
  const targetUrl = `${upstreamBase}/${path}${urlObj.search}`

  const newReq = new Request(targetUrl, {
    method: request.method,
    headers: request.headers,
    body: request.body
  })

  const res = await fetch(newReq)
  const proxyRes = new Response(res.body, res)

  proxyRes.headers.set('Access-Control-Allow-Origin', '*')
  return proxyRes
}
