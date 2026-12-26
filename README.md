# 去广告大全

![GitHub stars](https://img.shields.io/github/stars/zhangxuanyu2019/adblock-all?style=social)
![GitHub last commit](https://img.shields.io/github/last-commit/zhangxuanyu2019/adblock-all)

Quantumult X / Loon / Surge 去广告规则集，持续更新。

## 目录

| App | 功能 | Quantumult X | Loon | Surge |
|---|---|---|---|---|
| 网易云音乐 | 开屏/弹窗/评论区广告 | [导入](https://quantumult.app/x/open-app/ui?module=gallery&type=rewrite&action=add&content=%7B%22rewrite_remote%22%3A%20%5B%22https%3A//cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all%40main/NeteaseClean.conf%2C%20tag%3D%5Cu7f51%5Cu6613%5Cu4e91%5Cu53bb%5Cu5e7f%5Cu544a%2C%20update-interval%3D86400%2C%20opt-parser%3Dfalse%2C%20enabled%3Dtrue%22%5D%7D) | [插件](loon://import?plugin=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fzhangxuanyu2019%2Fadblock-all%40main%2FNeteaseClean.plugin) | [模块](surge:///install-module?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fzhangxuanyu2019%2Fadblock-all%40main%2FNeteaseClean.sgmodule) |
| 财新 | 信息流/开屏广告 + 每日自动签到 | [导入](https://quantumult.app/x/open-app/ui?module=gallery&type=rewrite&action=add&content=%7B%22rewrite_remote%22%3A%20%5B%22https%3A//cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all%40main/CaixinClean.conf%2C%20tag%3D%5Cu8d22%5Cu65b0%5Cu53bb%5Cu5e7f%5Cu544a%2C%20update-interval%3D86400%2C%20opt-parser%3Dfalse%2C%20enabled%3Dtrue%22%5D%7D) | [插件](loon://import?plugin=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fzhangxuanyu2019%2Fadblock-all%40main%2FCaixinClean.plugin) | [模块](surge:///install-module?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fzhangxuanyu2019%2Fadblock-all%40main%2FCaixinClean.sgmodule) |
| 微信公众号 | 文章内广告（已失效：广告走微信加密通道） | [导入](https://quantumult.app/x/open-app/ui?module=gallery&type=rewrite&action=add&content=%7B%22rewrite_remote%22%3A%20%5B%22https%3A//cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all%40main/WechatClean.conf%2C%20tag%3D%5Cu5fae%5Cu4fe1%5Cu516c%5Cu4f17%5Cu53f7%5Cu53bb%5Cu5e7f%5Cu544a%2C%20update-interval%3D86400%2C%20opt-parser%3Dfalse%2C%20enabled%3Dtrue%22%5D%7D) | [插件](loon://import?plugin=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fzhangxuanyu2019%2Fadblock-all%40main%2FWechatClean.plugin) | [模块](surge:///install-module?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fzhangxuanyu2019%2Fadblock-all%40main%2FWechatClean.sgmodule) |

## 微信公众号已失效

2026-12-26 实测：QX/Loon 均去不掉，广告走微信加密通道，网络层拦不了。规则保留仅供参考。

## 安装

> Loon/Surge 一键安装：请用 Safari 打开本页再点「插件/模块」，GitHub App 内点不动。


- **Quantumult X**：点上表「导入」，或在重写页添加远端引用
- **Loon**：插件页添加上表插件链接
- **Surge**：模块页添加上表模块链接

远端链接走 jsDelivr CDN 加速，内容与本仓库一致。

## 财新自动签到说明

1. 装好规则后，打开财新 App，进入「我的」→ 签到页，停留几秒
2. 脚本自动保存登录 Cookie，不用手动复制、不用填任何东西
3. 之后每天早上 8:00 自动签到，通知显示 +多少积分
4. 提示「未获取 Cookie」就重复第 1 步
5. QX 用户还要把规则里注释的定时任务行加到 `[task_local]`；Loon/Surge 已内置

## 更新日志

- 2026-12-26：新增微信公众号去广告（文章内广告，接口组合参考 RuCu6；信息流广告走微信加密通道，去不掉）
- 2026-12-26：新增财新去广告 + 自动签到（QX/Loon/Surge 三版）
- 2026-12-25：新增网易云音乐去广告（QX/Loon/Surge 三版）

## 反馈

广告没去掉或 App 异常，提 Issue 说明 App 版本和广告位置，附截图更好。

## 声明

仅供个人学习交流，请勿用于商业用途。使用规则产生的任何问题自行承担。
