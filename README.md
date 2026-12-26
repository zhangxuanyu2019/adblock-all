# 去广告大全

Quantumult X / Loon / Surge 去广告规则集。

## 网易云音乐去广告
开屏、弹窗、评论区广告。

- Quantumult X：`https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseClean.conf`
- Loon：`https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseClean.plugin`
- Surge：`https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseClean.sgmodule`

## 财新去广告 + 自动签到
信息流、开屏广告；每天 8:00 自动签到，通知显示 +多少积分。

使用说明：
1. 装好规则后，打开财新 App，进入「我的」→ 签到页，停留几秒
2. 脚本自动保存登录 Cookie，不用手动复制、不用填任何东西
3. 之后每天早上 8:00 自动签到
4. 提示「未获取 Cookie」就重复第 1 步
5. QX 用户还要把规则里注释的定时任务行加到 `[task_local]`；Loon/Surge 已内置

- Quantumult X：`https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/CaixinClean.conf`
- Loon：`https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/CaixinClean.plugin`
- Surge：`https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/CaixinClean.sgmodule`
