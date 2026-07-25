// Mock 兜底数据
// 当上游 http://codercba.com:5000 不可用时，由 [[path]].js 回退到此处返回 mock 数据
// 响应格式与真实后端一致：{ code, data }

const ok = (data) => ({ code: 0, data })

// ---------------- 登录（校验账号密码：mock / 123456） ----------------
const mockLogin = (creds) => {
  if (creds && creds.name === 'mockuser' && creds.password === '123456') {
    return ok({ id: 1, name: 'mockuser', token: 'mock-token-mockuser-123456' })
  }
  // 凭证错误（returnCode -1001 会被前端拦截器识别为请求失败）
  return {
    code: -1,
    returnCode: '-1001',
    msg: '账号或密码错误（mock 账号：mockuser / 123456）'
  }
}

// ---------------- 用户信息（GET /users/:id） ----------------
const mockUserInfo = () => ({
  id: 1,
  name: 'mockuser',
  realname: 'Mock 用户',
  cellphone: '13800138000',
  enable: 1,
  createAt: '2024-01-01 10:00:00',
  updateAt: '2024-06-01 10:00:00',
  role: { id: 1, name: '超级管理员', intro: '拥有所有权限' },
  department: { id: 1, name: '总公司', leader: '张三' }
})

// ---------------- 用户菜单（GET /role/:id/menu） ----------------
// type: 1=目录 2=菜单(url 跳转路由) 3=按钮权限
const mockMenus = () => [
  {
    id: 10,
    name: '系统管理',
    type: 1,
    url: '',
    icon: '',
    children: [
      {
        id: 101,
        name: '用户管理',
        type: 2,
        url: '/main/system/user',
        icon: '',
        children: [
          {
            id: 1011,
            name: '新建用户',
            type: 3,
            permission: 'system:users:create'
          },
          {
            id: 1012,
            name: '删除用户',
            type: 3,
            permission: 'system:users:delete'
          },
          {
            id: 1013,
            name: '修改用户',
            type: 3,
            permission: 'system:users:update'
          },
          {
            id: 1014,
            name: '查询用户',
            type: 3,
            permission: 'system:users:query'
          }
        ]
      },
      {
        id: 102,
        name: '角色管理',
        type: 2,
        url: '/main/system/role',
        icon: '',
        children: [
          {
            id: 1021,
            name: '新建角色',
            type: 3,
            permission: 'system:role:create'
          },
          {
            id: 1022,
            name: '删除角色',
            type: 3,
            permission: 'system:role:delete'
          },
          {
            id: 1023,
            name: '修改角色',
            type: 3,
            permission: 'system:role:update'
          },
          {
            id: 1024,
            name: '查询角色',
            type: 3,
            permission: 'system:role:query'
          }
        ]
      },
      {
        id: 103,
        name: '部门管理',
        type: 2,
        url: '/main/system/department',
        icon: '',
        children: [
          {
            id: 1031,
            name: '新建部门',
            type: 3,
            permission: 'system:department:create'
          },
          {
            id: 1032,
            name: '删除部门',
            type: 3,
            permission: 'system:department:delete'
          },
          {
            id: 1033,
            name: '修改部门',
            type: 3,
            permission: 'system:department:update'
          },
          {
            id: 1034,
            name: '查询部门',
            type: 3,
            permission: 'system:department:query'
          }
        ]
      },
      {
        id: 104,
        name: '菜单管理',
        type: 2,
        url: '/main/system/menu',
        icon: '',
        children: [
          {
            id: 1041,
            name: '新建菜单',
            type: 3,
            permission: 'system:menu:create'
          },
          {
            id: 1042,
            name: '删除菜单',
            type: 3,
            permission: 'system:menu:delete'
          },
          {
            id: 1043,
            name: '修改菜单',
            type: 3,
            permission: 'system:menu:update'
          },
          {
            id: 1044,
            name: '查询菜单',
            type: 3,
            permission: 'system:menu:query'
          }
        ]
      }
    ]
  },
  {
    id: 20,
    name: '商品管理',
    type: 1,
    url: '',
    icon: '',
    children: [
      {
        id: 201,
        name: '商品列表',
        type: 2,
        url: '/main/product/goods',
        icon: '',
        children: [
          {
            id: 2011,
            name: '新建商品',
            type: 3,
            permission: 'system:goods:create'
          },
          {
            id: 2012,
            name: '删除商品',
            type: 3,
            permission: 'system:goods:delete'
          },
          {
            id: 2013,
            name: '修改商品',
            type: 3,
            permission: 'system:goods:update'
          },
          {
            id: 2014,
            name: '查询商品',
            type: 3,
            permission: 'system:goods:query'
          }
        ]
      },
      {
        id: 202,
        name: '商品分类',
        type: 2,
        url: '/main/product/category',
        icon: '',
        children: [
          {
            id: 2021,
            name: '新建分类',
            type: 3,
            permission: 'system:category:create'
          },
          {
            id: 2022,
            name: '删除分类',
            type: 3,
            permission: 'system:category:delete'
          },
          {
            id: 2023,
            name: '修改分类',
            type: 3,
            permission: 'system:category:update'
          },
          {
            id: 2024,
            name: '查询分类',
            type: 3,
            permission: 'system:category:query'
          }
        ]
      }
    ]
  },
  {
    id: 30,
    name: '故事管理',
    type: 1,
    url: '',
    icon: '',
    children: [
      {
        id: 301,
        name: '故事列表',
        type: 2,
        url: '/main/story/list',
        icon: '',
        children: [
          {
            id: 3011,
            name: '新建故事',
            type: 3,
            permission: 'system:story:create'
          },
          {
            id: 3012,
            name: '删除故事',
            type: 3,
            permission: 'system:story:delete'
          },
          {
            id: 3013,
            name: '修改故事',
            type: 3,
            permission: 'system:story:update'
          },
          {
            id: 3014,
            name: '查询故事',
            type: 3,
            permission: 'system:story:query'
          }
        ]
      },
      { id: 302, name: '故事聊天', type: 2, url: '/main/story/chat', icon: '' }
    ]
  },
  {
    id: 40,
    name: '数据分析',
    type: 1,
    url: '',
    icon: '',
    children: [
      {
        id: 401,
        name: '数据大屏',
        type: 2,
        url: '/main/analysis/dashboard',
        icon: ''
      },
      {
        id: 402,
        name: '项目概览',
        type: 2,
        url: '/main/analysis/overview',
        icon: ''
      }
    ]
  }
]

// ---------------- 列表数据（POST /:entity/list） ----------------
const mockList = (entity) => {
  const data = {
    users: [
      {
        id: 1,
        name: 'admin',
        realname: '管理员',
        cellphone: '13800138000',
        enable: 1,
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00',
        department: { id: 1, name: '总公司' },
        role: { id: 1, name: '超级管理员' }
      },
      {
        id: 2,
        name: 'xiaoming',
        realname: '小明',
        cellphone: '13900139000',
        enable: 1,
        createAt: '2024-02-15 09:30:00',
        updateAt: '2024-05-20 14:20:00',
        department: { id: 2, name: '研发部' },
        role: { id: 2, name: '运营' }
      },
      {
        id: 3,
        name: 'xiaohong',
        realname: '小红',
        cellphone: '13700137000',
        enable: 0,
        createAt: '2024-03-10 16:00:00',
        updateAt: '2024-04-01 11:10:00',
        department: { id: 3, name: '市场部' },
        role: { id: 2, name: '运营' }
      }
    ],
    role: [
      {
        id: 1,
        name: '超级管理员',
        intro: '拥有所有权限',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 2,
        name: '运营',
        intro: '商品与故事管理',
        createAt: '2024-01-05 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      }
    ],
    department: [
      {
        id: 1,
        name: '总公司',
        parentId: 0,
        leader: '张三',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 2,
        name: '研发部',
        parentId: 1,
        leader: '李四',
        createAt: '2024-01-02 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 3,
        name: '市场部',
        parentId: 1,
        leader: '王五',
        createAt: '2024-01-03 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      }
    ],
    menu: [
      {
        id: 10,
        name: '系统管理',
        type: 1,
        url: '',
        icon: '',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 20,
        name: '商品管理',
        type: 1,
        url: '',
        icon: '',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 101,
        name: '用户管理',
        type: 2,
        url: '/main/system/user',
        icon: '',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 102,
        name: '角色管理',
        type: 2,
        url: '/main/system/role',
        icon: '',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 201,
        name: '商品列表',
        type: 2,
        url: '/main/product/goods',
        icon: '',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 401,
        name: '数据大屏',
        type: 2,
        url: '/main/analysis/dashboard',
        icon: '',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      }
    ],
    goods: [
      {
        id: 1,
        name: 'iPhone 15 Pro',
        oldPrice: 8999,
        newPrice: 7999,
        imgUrl: '',
        status: 1,
        createAt: '2024-04-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 2,
        name: 'MacBook Air',
        oldPrice: 7999,
        newPrice: 7499,
        imgUrl: '',
        status: 1,
        createAt: '2024-04-05 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 3,
        name: 'AirPods Pro',
        oldPrice: 1999,
        newPrice: 1599,
        imgUrl: '',
        status: 0,
        createAt: '2024-04-10 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      }
    ],
    category: [
      {
        id: 1,
        name: '手机数码',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 2,
        name: '家用电器',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 3,
        name: '服饰鞋包',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      }
    ],
    story: [
      {
        id: 1,
        name: '品牌故事',
        content: '<p>这是一个关于品牌的故事。</p>',
        imgurl: '',
        createAt: '2024-01-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      },
      {
        id: 2,
        name: '创始人的话',
        content: '<p>不忘初心，方得始终。</p>',
        imgurl: '',
        createAt: '2024-02-01 10:00:00',
        updateAt: '2024-06-01 10:00:00'
      }
    ]
  }
  const list = data[entity] || []
  return { list, totalCount: list.length }
}

// ---------------- 数据大屏（GET） ----------------
const categories = ['手机数码', '家用电器', '服饰鞋包', '食品生鲜', '美妆护肤']
const mockCategoryCount = () =>
  categories.map((name) => ({
    name,
    goodsCount: Math.floor(Math.random() * 40) + 10
  }))
const mockCategorySale = () =>
  categories.map((name) => ({
    name,
    goodsCount: Math.floor(Math.random() * 5000) + 1000
  }))
const mockCategoryFavor = () =>
  categories.map((name) => ({
    name,
    goodsFavor: Math.floor(Math.random() * 1500) + 200
  }))
const mockAddressSale = () => [
  { address: '北京', count: Math.floor(Math.random() * 5000) + 1000 },
  { address: '上海', count: Math.floor(Math.random() * 5000) + 1000 },
  { address: '广州', count: Math.floor(Math.random() * 5000) + 1000 },
  { address: '深圳', count: Math.floor(Math.random() * 5000) + 1000 },
  { address: '杭州', count: Math.floor(Math.random() * 5000) + 1000 },
  { address: '成都', count: Math.floor(Math.random() * 5000) + 1000 }
]

// ---------------- 路由匹配 ----------------
// path: /api/ 之后的路径，例如 "login"、"users/1"、"role/1/menu"、"users/list"
export function getMock(method, path, bodyText) {
  // 1. 登录 POST /login
  if (method === 'POST' && path === 'login') {
    let creds = {}
    try {
      creds = JSON.parse(bodyText || '{}')
    } catch (e) {
      creds = {}
    }
    return mockLogin(creds)
  }

  // 2. 用户信息 GET /users/:id
  if (method === 'GET' && /^users\/\d+$/.test(path)) return ok(mockUserInfo())

  // 3. 用户菜单 GET /role/:id/menu
  if (method === 'GET' && /^role\/\d+\/menu$/.test(path)) return ok(mockMenus())

  // 4. 数据大屏（先于通用 GET 匹配）
  if (method === 'GET' && path === 'goods/category/count')
    return ok(mockCategoryCount())
  if (method === 'GET' && path === 'goods/category/sale')
    return ok(mockCategorySale())
  if (method === 'GET' && path === 'goods/category/favor')
    return ok(mockCategoryFavor())
  if (method === 'GET' && path === 'goods/address/sale')
    return ok(mockAddressSale())

  // 5. 列表 POST /:entity/list
  if (method === 'POST' && /^[\w-]+\/list$/.test(path)) {
    return ok(mockList(path.split('/')[0]))
  }

  // 6. 新建 POST /:entity
  if (method === 'POST' && /^[\w-]+$/.test(path)) return ok({})
  // 7. 删除 DELETE /:entity/:id  ｜ 修改 PATCH /:entity/:id
  if ((method === 'DELETE' || method === 'PATCH') && /^[\w-]+\/\d+$/.test(path))
    return ok({})

  // 未匹配的接口返回空数据，避免页面崩溃
  return ok({ list: [], totalCount: 0 })
}
