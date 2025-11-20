# 环境变量配置

请在项目根目录创建 `.env` 文件（此文件已在 .gitignore 中，不会被提交到 Git），并填入以下内容：

```
VITE_SUPABASE_URL=你的Supabase项目URL
VITE_SUPABASE_ANON_KEY=你的Supabase Anon Key
```

## 如何获取 Supabase 凭证

1. 访问 [Supabase](https://supabase.com) 并登录
2. 创建新项目或选择现有项目
3. 进入项目后，点击左侧菜单的 "Settings"（设置）
4. 选择 "API" 选项
5. 在 "Project URL" 下复制你的项目 URL
6. 在 "Project API keys" 下找到 "anon public" key 并复制
7. 将这两个值填入 `.env` 文件

## 注意事项

- `.env` 文件包含敏感信息，不要提交到 Git
- 在 Netlify 部署时，需要在 Netlify 的项目设置中添加这两个环境变量


