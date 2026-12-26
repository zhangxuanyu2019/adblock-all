// 财新自动签到 by Brio
const KEY = "caixin_cookie";
if (typeof $request !== "undefined") {
  const c = $request.headers["Cookie"] || $request.headers["cookie"];
  if (c && c.includes("USER_LOGIN_CODE")) $prefs.setValueForKey(c, KEY);
  $done({});
} else {
  const cookie = $prefs.valueForKey(KEY);
  if (!cookie) { $notify("财新签到", "未获取 Cookie", "打开财新签到页一次"); $done(); }
  else $task.fetch({
    url: "https://gateway.caixin.com/api/signin/markRecord/markRecordForCookie",
    method: "POST",
    headers: { "Cookie": cookie, "Origin": "https://points.caixin.com", "Referer": "https://points.caixin.com/" },
    body: ""
  }).then(r => {
    let msg = r.body;
    try { const o = JSON.parse(r.body); msg = o.code === 0 ? (typeof o.data === "number" ? "签到成功 +" + o.data + " 积分" : String(o.data)) : o.msg; } catch(e) {}
    $notify("财新签到", "", msg);
    $done();
  }, e => { $notify("财新签到", "失败", String(e.error || e)); $done(); });
}
