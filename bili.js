const KEY = "bili_cookie";
const COIN_TARGET = 1;
const COIN_KEEP = 10;
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
if (typeof $request !== "undefined") {
  const c = $request.headers["Cookie"] || $request.headers["cookie"] || "";
  if (c.includes("SESSDATA=") && c.includes("bili_jct=")) {
    $prefs.setValueForKey(c, KEY);
    $notify("B站", "", "Cookie 获取成功");
  }
  $done({});
} else {
  main().catch(e => $notify("B站签到", "出错", String(e.message || e.error || e))).finally(() => $done());
}
async function main() {
  const cookie = $prefs.valueForKey(KEY);
  if (!cookie) throw new Error("请先获取 Cookie");
  const csrf = cookie.match(/bili_jct=([^;]+)/)[1];
  const req = async (url, body) => {
    const r = await $task.fetch({url, method: body ? "POST" : "GET", headers: {Cookie: cookie, "User-Agent": UA, Referer: "https://www.bilibili.com/", "Content-Type": "application/x-www-form-urlencoded"}, body});
    return JSON.parse(r.body);
  };
  const API = "https://api.bilibili.com";
  const show = j => j.code === 0 ? "成功" : (j.message || j.code);
  const nav = await req(`${API}/x/web-interface/nav`);
  if (!nav.data || !nav.data.isLogin) throw new Error("Cookie 失效");
  const pop = await req(`${API}/x/web-interface/popular?ps=30`);
  const list = pop.data.list;
  const bvid = list[0].bvid;
  const watch = await req(`${API}/x/click-interface/web/heartbeat`, `bvid=${bvid}&played_time=30&csrf=${csrf}`);
  const share = await req(`${API}/x/web-interface/share/add`, `bvid=${bvid}&csrf=${csrf}`);
  const today = await req(`${API}/x/web-interface/coin/today/exp`);
  if (today.code !== 0) throw new Error("查询今日投币失败");
  const need = Math.max(0, Math.min(COIN_TARGET - Math.floor(today.data / 10), Math.floor(nav.data.money - COIN_KEEP)));
  let done = 0, err = "";
  for (const v of list) {
    if (done >= need) break;
    const r = await req(`${API}/x/web-interface/coin/add`, `bvid=${v.bvid}&multiply=1&select_like=0&csrf=${csrf}`);
    if (r.code === 0) done++;
    else if (r.code !== 34005) { err = show(r); break; }
    await new Promise(ok => setTimeout(ok, 2000));
  }
  $notify("B站签到", nav.data.uname, `观看：${show(watch)}\n分享：${show(share)}\n投币：${done}个 ${err}`);
}
