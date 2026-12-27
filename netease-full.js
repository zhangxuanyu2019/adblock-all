// 网易云音乐去广告内置开关版 by Brio；接口参考 githubdulong/Script
const url = $request.url;
const store = {
  get(k){ try{ return typeof $prefs!=="undefined"?$prefs.valueForKey(k):(typeof $persistentStore!=="undefined"?$persistentStore.read(k):null);}catch(e){return null;} },
  set(k,v){ try{ if(typeof $prefs!=="undefined")$prefs.setValueForKey(v,k); else if(typeof $persistentStore!=="undefined")$persistentStore.write(v,k);}catch(e){} }
};
if (url.includes("/wyy-settings")) {
  if ($request.method === "POST") { store.set("netease_full_cfg", $request.body||"{}"); $done({response:{status:200,headers:{"Content-Type":"application/json"},body:"{\"ok\":1}"}}); }
  else {
    const cfg = store.get("netease_full_cfg") || "{}";
    const html = `<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><title>去广告设置</title><style>body{font-family:-apple-system;background:#eef2f8;margin:0;padding:16px}h3{color:#666;font-size:13px}.card{background:#fff;border-radius:14px;padding:4px 16px}.row{display:flex;justify-content:space-between;padding:14px 0;border-bottom:1px solid #eee}input[type=checkbox]{width:44px;height:24px}button{width:100%;padding:16px;border:0;border-radius:14px;background:#fff;color:red;font-size:16px;margin-top:16px}</style><h2>去广告设置</h2><div id=app></div><button onclick="save()">保存（重启 App 生效）</button><button onclick="localStorage.clear();location.reload()">恢复默认</button><script>let cfg=${cfg};const groups={"底部 Tab（开启即隐藏）":["发现","漫游","笔记","关注","搜索"],"顶部 Tab（开启即显示）":["心动","音乐","播客","听书","活动Tab"],"首页卡片（开启即显示）":["问候语","每日推荐","推荐歌单","最近常听","音乐合伙人","雷达歌单","排行榜","推荐专属歌单","你的专属歌单","私房推荐歌曲","红心相似歌曲"]};let h="";for(const g in groups){h+="<h3>"+g+"</h3><div class=card>";for(const n of groups[g])h+='<div class=row><span>'+n+'</span><input type=checkbox data-k="'+n+'" '+(cfg[n]?"checked":"")+"></div>";h+="</div>"}document.getElementById("app").innerHTML=h;function save(){let o={};document.querySelectorAll("input").forEach(i=>o[i.dataset.k]=i.checked);fetch(location.href,{method:"POST",body:JSON.stringify(o)}).then(()=>alert("已保存，重启网易云生效"))}</script>`;
    $done({response:{status:200,headers:{"Content-Type":"text/html;charset=utf-8"},body:html}});
  }
} else {
  let body = $response.body;
  try {
    const cfg = JSON.parse(store.get("netease_full_cfg") || "{}");
    const o = JSON.parse(body);
    const hideBottom = ["发现","漫游","笔记","关注","搜索"].filter(n=>cfg[n]);
    const clean = v => {
      if (Array.isArray(v)) return v.map(clean).filter(x=>{
        if(!x||typeof x!=="object") return true;
        const name=x.name||x.title||x.text||"";
        if(hideBottom.includes(name)) return false;
        if(x.ad||x.adInfo||x.promotion||x.isAd) return false;
        return true;
      });
      if (v && typeof v === "object") for (const k of Object.keys(v)) {
        if (/^(ad|ads|adInfo|advertisement|promotion|banner|popup|redPoint|redpoint)$/i.test(k)) delete v[k];
        else v[k]=clean(v[k]);
      }
      return v;
    };
    body = JSON.stringify(clean(o));
  } catch(e) {}
  $done({body});
}
