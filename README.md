# ApiV3

Vue3 + Vite + TypeScript + Pinia 项目框架

## 项目特性

- ✅ Vue 3 Composition API
- ✅ Vite 构建工具
- ✅ TypeScript 类型支持
- ✅ Pinia 状态管理
- ✅ Vue Router 路由管理
- ✅ 多个 API 代理配置
- ✅ Docker 容器化支持
- ✅ ESLint 代码规范

## 项目结构

```
ApiV3/
├── src/
│   ├── assets/          # 静态资源
│   ├── components/      # 组件
│   ├── router/         # 路由配置
│   ├── services/       # API 服务
│   ├── stores/         # Pinia stores
│   ├── views/          # 页面组件
│   ├── App.vue         # 根组件
│   └── main.ts         # 入口文件
├── public/             # 公共资源
├── Dockerfile          # 生产环境 Dockerfile
├── Dockerfile.dev      # 开发环境 Dockerfile
├── docker-compose.yml  # Docker Compose 配置
└── package.json        # 项目依赖
```

## API 代理配置

项目配置了三个 API 代理：

- `/api/v1` → 代理到 `VITE_API_V1_URL` (默认: http://localhost:18080)
- `/api/v2` → 代理到 `VITE_API_V2_URL` (默认: http://localhost:18081)
- `/api/v3` → 代理到 `VITE_API_V3_URL` (默认: http://localhost:18082)

### 使用方式

在 `src/services/api.ts` 中已经创建了三个 API 实例：

```typescript
import { apiV1, apiV2, apiV3 } from '@/services/api'

// 使用 API V1
const response = await apiV1.get('/endpoint')

// 使用 API V2
const response = await apiV2.post('/endpoint', data)

// 使用 API V3
const response = await apiV3.put('/endpoint', data)
```

## 快速开始

### 使用 Docker Compose（推荐）

1. 启动所有服务（生产环境）：
```bash
docker compose up
```

2. 启动开发环境：
```bash
docker compose --profile dev up frontend-dev
```

3. 访问应用：
- 前端应用: http://localhost:5173
- API V1: http://localhost:18080
- API V2: http://localhost:18081
- API V3: http://localhost:18082

### 本地开发

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

4. 预览生产构建：
```bash
npm run preview
```

## Docker 服务说明

- `frontend`: 生产环境前端服务（Nginx）
- `frontend-dev`: 开发环境前端服务（Vite Dev Server）
- `api-v1`: API V1 服务（示例，使用 Nginx）
- `api-v2`: API V2 服务（示例，使用 Nginx）
- `api-v3`: API V3 服务（示例，使用 Nginx）

## 开发指南

### 添加新的 Store

在 `src/stores/` 目录下创建新的 store 文件：

```typescript
import { defineStore } from 'pinia'

export const useMyStore = defineStore('myStore', () => {
  // store 逻辑
})
```

### 添加新的路由

在 `src/router/index.ts` 中添加路由配置：

```typescript
{
  path: '/new-route',
  name: 'NewRoute',
  component: () => import('@/views/NewRoute.vue'),
}
```

## 许可证

MIT
