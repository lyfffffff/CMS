# Vue3 Admin 商品后台管理系统

## 线上访问

- 访问地址：<https://cms-2tm.pages.dev>
- 登录账号：`coderwhy` / 密码：`123456`

## 产品简介

基于 Vue3 + TypeScript + Element Plus 的企业级后台管理系统，提供用户管理、角色权限、部门组织、商品管理、数据可视化等完整功能，适用于电商、零售等业务场景的后台运营管理。

## 产品功能

### 1. 系统管理

| 模块 | 功能说明 |
|------|----------|
| **用户管理** | 用户列表、搜索、新建/编辑用户、删除用户；支持按用户名、手机号筛选；关联部门与角色 |
| **角色管理** | 角色列表、新建/编辑角色、删除角色；配置角色菜单权限 |
| **部门管理** | 部门树形结构、新建/编辑部门、删除部门；支持上级部门选择 |
| **菜单管理** | 系统菜单配置、层级管理 |

### 2. 商品管理

| 模块 | 功能说明 |
|------|----------|
| **商品列表** | 商品展示、分页、搜索；商品图片预览（点击放大）；原价/现价展示 |
| **商品分类** | 分类列表、搜索、分页 |

### 3. 数据分析

| 模块 | 功能说明 |
|------|----------|
| **数据大屏** | 分类商品数量饼图/玫瑰图、不同城市销量地图、分类销量折线图、分类收藏柱状图 |
| **统计概览** | 项目介绍、技术栈说明、项目结构、开发规范、Git 提交规范 |

### 4. 故事管理

| 模块 | 功能说明 |
|------|----------|
| **故事列表** | 故事内容列表展示 |
| **富文本编辑** | 基于 wangeditor 的富文本编辑器 |

### 5. 通用能力

- **登录认证**：账号密码登录、Token 持久化、路由守卫
- **权限控制**：基于角色的菜单动态加载、按钮级权限（新建/编辑/删除/查询）
- **面包屑导航**：根据当前路由自动生成
- **侧边栏折叠**：支持收起/展开

---

## 技术架构

### 技术栈

| 类别 | 技术选型 |
|------|----------|
| 框架 | Vue 3、Vue Router 4、Vuex 4 |
| 语言 | TypeScript |
| UI 组件 | Element Plus |
| 图表 | ECharts 5 |
| 富文本 | wangeditor |
| 请求 | Axios |
| 样式 | Less |
| 工具 | Day.js、normalize.css、highlight.js |

### 架构特点

- **配置化开发**：表格、表单、搜索通过 JSON 配置驱动，减少重复代码
- **自定义 Hooks**：`usePageSearch`、`usePageModal`、`usePermission` 等封装通用逻辑
- **Base-UI 组件库**：表单、表格、卡片、面包屑、图表等可复用基础组件
- **动态路由**：根据用户角色/菜单动态注册路由

---

## 项目启动

### 环境要求

- Node.js 14+
- npm 6+

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

开发环境默认代理 `/api` 至 `http://codercba.com:5000/`，需确保后端服务可访问。

### 生产构建

```bash
npm run build
```

### 代码格式化

```bash
npm run prettier
```

### 提交代码

```bash
git add .
npm run commit   # 使用 commitizen 规范提交
git push
```

---

## 线上部署

部署于 Cloudflare Pages，通过 Git 集成自动部署：推送 `main` 分支即触发 `npm run build` 并发布。

后端 `http://codercba.com:5000/` 仅支持 HTTP，而 Pages 强制 HTTPS，直连会触发 Mixed Content 与跨域问题。项目通过 Cloudflare Pages Functions 自建同域代理解决：

```
浏览器 (https://cms-2tm.pages.dev/api/xxx)
  -> Cloudflare Pages Functions (functions/api/[[path]].js)
  -> http://codercba.com:5000/xxx
```

- 前端统一请求相对路径 `/api/*`（`src/service/request/config.ts`）
- `functions/api/[[path]].js` 拦截 `/api/*` 转发到后端；同域名无跨域，CF 服务端发请求无 Mixed Content
- 开发环境 `/api` 由 `vue.config.js` devServer.proxy 处理，同样转发到 `http://codercba.com:5000/`

### 本地预览生产行为

修改 `functions/` 下的代理代码后，建议先用 wrangler 在本地模拟完整生产环境（含 Functions 代理），无需推送即可验证：

```bash
npm run preview
```

该命令会先构建生产产物，再用 wrangler 启动本地 Pages 服务，访问 <http://localhost:8788>，行为与线上完全一致。兼容性日期等配置见根目录 `wrangler.toml`。

---

## 项目结构

```
vue3-ts-management/
├── .husky/              # Git hooks，commit 时执行代码校验
├── functions/           # Cloudflare Pages Functions（/api 代理转发）
│   └── api/[[path]].js  # 同域代理，转发到 http://codercba.com:5000
├── public/              # 静态资源
├── src/
│   ├── assets/          # 图片、样式等静态资源
│   ├── base-ui/         # 基础 UI 组件（form、table、card、echart、breadcrumb 等）
│   ├── components/      # 业务组件（nav-menu、nav-header、page-search、page-content、page-modal 等）
│   ├── global/          # 全局注册（Element Plus 按需引入、全局属性）
│   ├── hooks/           # 组合式 Hooks（use-page-search、use-page-modal、use-permission）
│   ├── router/          # 路由配置（主路由 + 动态子路由）
│   ├── service/         # API 请求封装
│   ├── store/           # Vuex 状态管理（login、system、dashboard）
│   ├── utils/           # 工具函数（缓存、菜单映射、日期格式化等）
│   ├── views/           # 页面视图
│   │   ├── login/       # 登录页
│   │   ├── main/        # 主布局及子页面
│   │   │   ├── analysis/  # 数据分析（dashboard、overview）
│   │   │   ├── product/   # 商品管理（goods、category）
│   │   │   ├── story/     # 故事管理（list、chat）
│   │   │   └── system/    # 系统管理（user、role、department、menu）
│   │   └── not-found/   # 404 页面
│   ├── App.vue
│   ├── main.ts
│   └── shims-*.d.ts     # TypeScript 类型声明
├── .editorconfig        # 编辑器统一规范
├── .env.development     # 开发环境变量
├── .env.production      # 生产环境变量
├── .eslintrc.js         # ESLint 配置
├── .prettierrc          # Prettier 配置
├── babel.config.js
├── commitlint.config.js # Commit 提交规范
├── package.json
├── tsconfig.json
├── vue.config.js        # Vue CLI 配置（代理、别名）
└── wrangler.toml        # Cloudflare Pages 本地预览配置（兼容性日期）
```

---

## 路径别名

| 别名 | 路径 |
|------|------|
| `@` | `src/` |
| `_c` | `src/components/` |

---

## 开发规范

- **文件命名**：小写，多词用 `-` 分隔
- **组件命名**：大写开头，驼峰
- **Git 提交**：遵循 Conventional Commits（feat、fix、docs、style、refactor 等）

---

## 版本信息

- 项目名称：vue3-ts-cms-dev
- 版本：0.1.0
