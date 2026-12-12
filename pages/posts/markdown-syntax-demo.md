---
title: Markdown 语法完整示例[AI出品教程]
date: 2026-12-12
updated: 2026-12-12
# 脚手架示例文：本地 dev 可查阅，生产构建不发布
draft: true
categories:
  - 建站记录
tags:
  - Valaxy
  - Markdown
description: 用一篇可对照的示例，掌握 Valaxy 中常用的 Markdown 写法：标题、列表、代码、表格、图片、摘要分界与 Vue 组件。
---

## 标题与段落

这是第一段。段落之间空一行才会分开。

单换行不会换行；想强制换行，在行尾加两个空格，  
就像这样。

### 三级标题

## 强调与行内元素

**加粗文字**、*斜体文字*、~~删除线~~、行内代码 `const a = 1`。

这是一个[外部链接](https://valaxy.site/zh/)；这是本站链接：[回到首页](https://hjhand.github.io/)。

## 列表

- 无序列表第一项
- 第二项
  - 缩进的子项

1. 有序列表第一项
2. 第二项

- [x] 已完成的任务
- [ ] 未完成的任务

## 引用与分割线

> 这是一段引用。
> 引用可以写多行。

---

## 图片

图片放在 `public/images/`，用绝对路径引用：

![头像](/images/avatar.jpg)

## 代码块

普通代码块（开头和结尾各三个反引号，结尾必须独占一行）：

```ts
const message = 'Hello, Valaxy!'
console.log(message)
```

如果想在文章里**展示**反引号本身，用四个反引号包住：

````md
```bash
echo "hello"
```
````

## 表格

| 功能 | 写法 | 说明 |
| --- | --- | --- |
| 加粗 | `**文字**` | 普通强调 |
| 换行 | 第一行<br>第二行 | 单元格内用 `<br>` |
| 链接 | `[文字](url)` | 标准 Markdown |

## 摘要分界

下面这行之前的内容会出现在首页摘要里，之后的内容只在文章页显示。

<!-- more -->

这部分点进文章才能看到。

## Valaxy 专属：Vue 组件

Markdown 里可以直接写 Vue 组件：

<HelloValaxyCover subtitle="这是示例文章里的 Vue 组件" />

如果你不想渲染组件，只想展示代码，用反引号包住：

`<HelloValaxyCover />`

## 脚注

这里有一个脚注引用。[^1]

[^1]: 这是脚注内容，Valaxy 支持。

## frontmatter 里的实用字段

- `draft: true`：草稿，只在 `pnpm dev` 时可见
- `hide: true`：隐藏，不出现在首页和归档
- `top: 1`：置顶，数字越大越靠前
