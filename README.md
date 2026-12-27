# 去广告大全

![GitHub stars](https://img.shields.io/github/stars/zhangxuanyu2019/adblock-all?style=social)
![GitHub last commit](https://img.shields.io/github/last-commit/zhangxuanyu2019/adblock-all)

Quantumult X / Loon / Surge 去广告规则集，持续更新。规则经真机抓包验证，不靠猜。

> Loon/Surge 一键安装：请用 Safari 打开本页再点链接，GitHub App 内点不动。也可以复制下面订阅地址手动添加。

## 网易云音乐

开屏/弹窗/评论区广告。

### 订阅地址

**Quantumult X 远程重写**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseClean.conf
```

**Loon 插件**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseClean.plugin
```

**Surge 模块**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseClean.sgmodule
```

### 设置说明

装好后杀掉网易云重开。评论区广告随机出现，没去掉就更新一次远端规则再看。



## 网易云音乐去广告内置开关版

开屏/弹窗/评论区/Tab/首页卡片全净化。接口参考 githubdulong/Script 公开规则，在此注明。

### 订阅地址

**Quantumult X 远程重写**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseFull.conf
```

**Loon 插件**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseFull.plugin
```

**Surge 模块**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseFull.sgmodule
```

### 设置说明

装好后杀掉网易云重开。与普通版二选一，不要同时装。

## 财新

信息流/开屏广告 + 每日自动签到。

### 订阅地址

**Quantumult X 远程重写**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/CaixinClean.conf
```

**Loon 插件**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/CaixinClean.plugin
```

**Surge 模块**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/CaixinClean.sgmodule
```

### 设置说明

1. 装好规则后，打开财新 App，进入「我的」→ 签到页，停留几秒
2. 脚本自动保存登录 Cookie，不用手动复制、不用填任何东西
3. 之后每天早上 8:00 自动签到，通知显示 +多少积分
4. 提示「未获取 Cookie」就重复第 1 步
5. QX 用户还要把规则里注释的定时任务行加到 `[task_local]`；Loon/Surge 已内置


## 微信公众号

文章内广告（待验证：时好时坏，广告有时走接口能去、有时走微信加密通道去不了；信息流广告去不掉）。接口组合参考 RuCu6。

### 订阅地址

**Quantumult X 远程重写**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/WechatClean.conf
```

**Loon 插件**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/WechatClean.plugin
```

**Surge 模块**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/WechatClean.sgmodule
```

### 设置说明

装好后打开任意公众号文章看文末广告。QX 用户还要手动加分流规则到 `[filter_local]`：`host-suffix, wxs.qq.com, reject`（Loon/Surge 已内置）。判断有没有命中：请求记录里有 `mp.weixin.qq.com/mp/getappmsgad` 且策略为 REJECT/脚本才算命中。


## 更新日志

- 2026-12-27：README 改为各端订阅链接 + 设置说明
- 2026-12-26：新增微信公众号去广告（待验证，接口组合参考 RuCu6）
- 2026-12-26：新增财新去广告 + 自动签到（QX/Loon/Surge 三版）
- 2026-12-25：新增网易云音乐去广告（QX/Loon/Surge 三版）

## 反馈

广告没去掉或 App 异常，提 Issue 说明 App 版本和广告位置，附截图更好。

## 声明

仅供个人学习交流，请勿用于商业用途。使用规则产生的任何问题自行承担。
