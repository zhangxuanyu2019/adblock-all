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




## 网易云音乐净化（测试版）

原作者 Yu9191，来源 githubdulong/Script 仓库，在此注明。装好后杀掉网易云重开，侧边栏「去广告设置」里调开关。与普通版二选一，不要同时装。

**Quantumult X 远程重写**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseFullTest.conf
```

**Loon 插件**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseFullTest.plugin
```

**Surge 模块**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/NeteaseFullTest.sgmodule
```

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


## QQ音乐去广告（开屏+推荐页）

2026-12-27 真机抓包：广告走 `ad.tencentmusic.com` / `tmead.y.qq.com` 下发、`adcdn6.tencentmusic.com` 素材、广点通 `gdt.qq.com` / `pgdt.gtimg.cn` / `gdtimg.com`。

**Quantumult X 重写**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/QQMusicClean.conf
```

**Loon 插件**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/QQMusicClean.plugin
```

**Surge 模块**

```
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/QQMusicClean.sgmodule
```

### 设置说明

QX 用户还要把拦截规则加到 `[filter_local]` **最前面**（加在后面会被前面的规则先匹配）：`host, ad.tencentmusic.com, reject`、`host, adcdn6.tencentmusic.com, reject`、`host, tmead.y.qq.com, reject`、`host, pgdt.gtimg.cn, reject`、`host-suffix, gdt.qq.com, reject`、`host-suffix, gdtimg.com, reject`。Loon/Surge 已内置。

注意：开屏广告素材会提前预加载缓存，清缓存清不掉。2026-12-27 实测：卸载重装后一度无广告，下午开屏广告又靠预加载缓存回来；三版已补开屏素材路径拦截（`y.gtimg.cn` 的 `t_splash_info` 等，参考 fmz200/wool_scripts），装好后仍有开屏广告的话再卸载重装一次清掉旧缓存。补拦截后是否长期干净还在验证中。


## 微博净化（开屏+信息流）

来源：Morales Rodrigo 经 Cosmo 共享，Brio 补开屏预加载拦截并托管。2026-12-29 实测 QX 开屏广告去掉。

- Quantumult X：https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/WeiboClean.conf
- Loon：https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/WeiboClean.plugin
- Surge：https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/WeiboClean.sgmodule

装好后开启 MitM 并信任证书，杀掉微博重开。Loon/Surge 版未实测。

## 电信流量查询（Quantumult X）

打开中国电信小程序查询一次并保存查询凭证后，每天 9:00、21:00 自动查询通用/定向流量剩余量并通知。凭证只保存在本机 Quantumult X 中，不需要填写账号密码。

来源：原创（zhangxuanyu2019）。

### 订阅地址

**Quantumult X 远程重写**

```text
https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/189.conf
```

### 设置说明

1. 添加上面的远程重写，并确认 Quantumult X 已开启 MitM、已安装并信任证书，MitM 主机名包含 `wcmp.189.cn`。
2. 远端规则默认注释了凭证获取，避免每次打开小程序都重复获取。首次使用时，把下面这行临时加入 `[rewrite_local]`：

   ```text
   ^https://wcmp\.189\.cn/xcxApiService/api/gateway url script-request-body https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/189.js
   ```

3. 把下面这行加入 `[task_local]`：

   ```text
   0 9,21 * * * https://cdn.jsdelivr.net/gh/zhangxuanyu2019/adblock-all@main/189.js, tag=电信流量, enabled=true
   ```

4. 打开中国电信小程序，进入流量查询或套餐余量页面。看到「查询凭证已保存」后，回到 Quantumult X，把第 2 步的本地规则注释或删除；以后打开小程序不会再重复获取凭证，定时查询照常运行。
5. 定时查询提示「查询失败，请重新打开小程序」时，说明凭证可能已失效：重新加入第 2 步的本地规则，打开小程序查一次流量，保存成功后再注释或删除该行。
6. 不要把包含请求头、请求体或本地脚本数据的日志和截图发给别人。

## 更新日志

- 2026-12-30：新增电信流量查询（Quantumult X，原创；凭证捕获已真机确认，定时查询验证中）

- 2026-12-29：新增微博净化（开屏+信息流，QX/Loon/Surge 三版，QX 实测开屏去掉）

- 2026-12-27：新增 QQ音乐去广告（开屏+推荐页，QX/Loon/Surge 三版；开屏预加载缓存问题验证中）
- 2026-12-27：README 改为各端订阅链接 + 设置说明
- 2026-12-26：新增微信公众号去广告（待验证，接口组合参考 RuCu6）
- 2026-12-26：新增财新去广告 + 自动签到（QX/Loon/Surge 三版）
- 2026-12-25：新增网易云音乐去广告（QX/Loon/Surge 三版）

## 反馈

广告没去掉或 App 异常，提 Issue 说明 App 版本和广告位置，附截图更好。

## 声明

仅供个人学习交流，请勿用于商业用途。使用规则产生的任何问题自行承担。
