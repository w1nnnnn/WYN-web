# 网易邮箱邮件发送功能配置说明

## 概述
本网站使用 EmailJS 服务来实现真正的邮件发送功能，专门配置支持网易邮箱（163.com），用户填写表单后可以直接发送邮件到你的邮箱，无需手动操作。

## 配置步骤

### 1. 注册 EmailJS 账号
1. 访问 [EmailJS官网](https://www.emailjs.com/)
2. 点击右上角 "Sign Up" 注册免费账号
3. 使用你的网易邮箱 (w18303569199@163.com) 注册
4. 登录到控制台

### 2. 配置网易邮箱服务
1. 在 EmailJS 控制台中，点击左侧菜单 **"Email Services"**
2. 点击 **"Add New Service"**
3. 选择 **"Gmail"**（EmailJS 推荐使用 Gmail 服务，但可以发送到任何邮箱）
4. 连接你的 Gmail 账号（如果没有，可以注册一个免费的 Gmail 账号）
5. 创建完成后，记录下生成的 **Service ID**（格式：`service_xxxxxxx`）

### 3. 创建网易邮箱专用模板
1. 在控制台中点击左侧菜单 **"Email Templates"**
2. 点击 **"Create New Template"**
3. 设置模板内容：

**模板设置：**
- **Template Name**: `网易邮箱联系表单`
- **Subject**: `来自 {{from_name}} 的留言`
- **Content**:
```
收件人: w18303569199@163.com
主题: {{subject}}

来自: {{from_name}} ({{from_email}})

留言内容:
{{message}}

---
此邮件来自您的个人博客网站
发送时间: {{send_date}}
```

4. 保存模板后，记录下生成的 **Template ID**（格式：`template_xxxxxxx`）

### 4. 获取公钥
1. 在控制台中点击左侧菜单 **"Account"**
2. 选择 **"API Keys"**
3. 复制 **Public Key**（格式：`user_xxxxxxx`）

### 5. 更新代码
在 `script.js` 文件中，将以下占位符替换为实际值：

```javascript
// 第 83 行
emailjs.init("YOUR_PUBLIC_KEY"); //NPRPaKvqpx7T47Rf

// 第 99 行
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
// 替换为你的 Service ID 和 Template ID
// 例如: 'service_xyz789', 'template_abc123'
```

## 网易邮箱特殊配置

### 方法一：使用 Gmail 服务（推荐）
- 注册一个免费的 Gmail 账号
- 在 EmailJS 中使用 Gmail 服务
- 邮件会发送到你的网易邮箱

### 方法二：使用网易邮箱 SMTP（需要额外配置）
如果你希望直接使用网易邮箱发送，需要：
1. 开启网易邮箱的 SMTP 服务
2. 获取授权码
3. 使用自定义 SMTP 配置

## 功能特点
- ✅ 真正的自动发送邮件到网易邮箱
- ✅ 无需用户手动操作
- ✅ 支持表单验证
- ✅ 发送状态提示
- ✅ 错误处理机制
- ✅ 自动添加发送时间

## 免费版限制
- 每月可发送 200 封邮件
- 适合个人博客使用

## 注意事项
- 请妥善保管你的 EmailJS 密钥
- 建议在正式部署前测试邮件发送功能
- 如果邮件发送失败，会显示错误信息供用户参考
- 网易邮箱可能会将某些邮件标记为垃圾邮件，请检查垃圾邮件文件夹
