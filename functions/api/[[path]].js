// Cloudflare Pages Functions 代理
// 解决：1) 后端仅支持 HTTP，HTTPS 页面请求被浏览器拦截（Mixed Content）
//      2) 跨域问题（前端与代理同域名，浏览器不触发跨域校验）
//      3) 后端不可用时，回退到 mock 数据，保证项目可运行
// 请求走向：浏览器(/api/xxx) -> 本函数 -> http://codercba.com:5000/xxx（失败则用 mock）

import { getMock } from './_mock.js'

// 处理 OPTIONS 预检请求
export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
      'Access-Control-Allow-Headers': '*',
      'Access-Control-Max-Age': '86400'
    }
  })
}

function json(data) {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*'
    }
  })
}

export async function onRequest({ request, params }) {
  const path = params.path.join('/')
  const upstreamBase = 'http://codercba.com:5000'
  const urlObj = new URL(request.url)
  const targetUrl = `${upstreamBase}/${path}${urlObj.search}`

  // 读取请求体（同时用于转发上游与 mock 校验）
  const hasBody = !['GET', 'HEAD'].includes(request.method)
  const bodyText = hasBody ? await request.text() : undefined

  // 尝试请求真实后端
  try {
    const newReq = new Request(targetUrl, {
      method: request.method,
      headers: request.headers,
      body: bodyText
    })
    const res = await fetch(newReq)

    // 后端可用（2xx）-> 原样返回
    if (res.ok) {
      const proxyRes = new Response(res.body, res)
      proxyRes.headers.set('Access-Control-Allow-Origin', '*')
      return proxyRes
    }

    // 后端返回 4xx -> 不兜底，透传错误（如 401 未授权属正常业务逻辑）
    if (res.status >= 400 && res.status < 500) {
      const proxyRes = new Response(res.body, res)
      proxyRes.headers.set('Access-Control-Allow-Origin', '*')
      return proxyRes
    }

    // 5xx -> 后端异常，回退 mock
    console.log(
      `[mock-fallback] upstream ${res.status} for ${request.method} /${path}`
    )
    return json(getMock(request.method, path, bodyText))
  } catch (err) {
    // 网络错误（连接拒绝/超时/DNS 失败）-> 后端不可用，回退 mock
    console.log(
      `[mock-fallback] upstream unreachable: ${err.message} for ${request.method} /${path}`
    )
    return json(getMock(request.method, path, bodyText))
  }
}
