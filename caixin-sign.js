// 财新自动签到 by Brio（QX/Loon/Surge 通用）
const KEY = "caixin_cookie";
const store = {
  get: k => typeof $prefs !== "undefined" ? $prefs.valueForKey(k) : $persistentStore.read(k),
  set: (v, k) => typeof $prefs !== "undefined" ? $prefs.setValueForKey(v, k) : $persistentStore.write(v, k)
};
const notify = (t, s, b) => typeof $notify !== "undefined" ? $notify(t, s, b) : $notification.post(t, s, b);
if (typeof $request !== "undefined") {
  // 获取 Cookie
  const c = $request.headers["Cookie"] || $request.headers["cookie"];
  if (c && c.includes("USER_LOGIN_CODE")) store.set(c, KEY);
  $done({});
} else {
  // 定时任务：签到，返回积分
  const cookie = store.get(KEY);
  if (!cookie) { notify("财新签到", "未获取 Cookie", "打开财新签到页一次"); $done(); }
  else {
    const req = {
      url: "https://gateway.caixin.com/api/signin/markRecord/markRecordForCookie",
      headers: { "Cookie": cookie, "Origin": "https://points.caixin.com", "Referer": "https://points.caixin.com/" },
      body: ""
    };
    const handle = body => {
      let msg = body;
      try { const o = JSON.parse(body); msg = o.code === 0 ? (typeof o.data === "number" ? "签到成功 +" + o.data + " 积分" : String(o.data)) : o.msg; } catch(e) {}
      notify("财新签到", "", msg);
      $done();
    };
    if (typeof $task !== "undefined") $task.fetch({ ...req, method: "POST" }).then(r => handle(r.body), e => { notify("财新签到", "失败", String(e.error || e)); $done(); });
    else $httpClient.post(req, (e, r, body) => e ? (notify("财新签到", "失败", String(e)), $done()) : handle(body));
  }
}
