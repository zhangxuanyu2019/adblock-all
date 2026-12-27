// 网易云音乐去广告内置开关版 by Brio
// 接口与默认开关参考 Yu9191 / githubdulong/Script 公开模块，在此注明；脚本为自写。
const url = ($request && $request.url) || "";
const store = {
  get(k){ try{ return typeof $prefs!=="undefined" ? $prefs.valueForKey(k) : (typeof $persistentStore!=="undefined" ? $persistentStore.read(k) : null); }catch(e){ return null; } },
  set(k,v){ try{ if(typeof $prefs!=="undefined") $prefs.setValueForKey(v,k); else if(typeof $persistentStore!=="undefined") $persistentStore.write(v,k); }catch(e){} }
};
const BOTTOM = ["发现","漫游","笔记","关注","搜索"];
const TOP = ["心动","音乐","播客","听书","活动Tab","年报","免费听","福利","AI写歌"];
const HOME = ["问候语","每日推荐","推荐歌单","最近常听","音乐合伙人","雷达歌单","排行榜","推荐专属歌单","你的专属歌单","私房推荐歌曲","红心相似歌曲"];
const DEFAULTS = {"漫游":true,"关注":true,"搜索":true,"心动":true,"雷达歌单":true,"你的专属歌单":true,"私房推荐歌曲":true,"红心相似歌曲":true};
const CODES = {FX:"发现",MY:"漫游",DT:"笔记",GZ:"关注",SOU:"搜索",XD:"心动",YY:"音乐",BK:"播客",TS:"听书",HDTAB:"活动Tab",PRGG:"问候语",PRDRD:"每日推荐",PRSCVPT:"推荐歌单",PRST:"最近常听",HMPR:"音乐合伙人",PRRR:"雷达歌单",PRRK:"排行榜",PRMST:"推荐专属歌单",PRCN:"你的专属歌单",PRPRS:"私房推荐歌曲",PRRSS:"红心相似歌曲"};
const RENAMES = {SY_NAME:"首页",WD_NAME:"我的",MY_NAME:"漫游",DT_NAME:"笔记",FX_NAME:"发现"};
function loadCfg(){
  let cfg = Object.assign({}, DEFAULTS);
  try{
    const a = typeof $argument!=="undefined" ? String($argument) : "";
    a.split("&").forEach(p=>{ const i=p.indexOf("="); if(i<0) return; const k=p.slice(0,i), v=decodeURIComponent(p.slice(i+1));
      if(CODES[k]) cfg[CODES[k]] = (v==="1"||v==="true");
      if(RENAMES[k] && v && v!=="0") cfg["name_"+RENAMES[k]] = v;
    });
  }catch(e){}
  try{ const s = store.get("netease_full_cfg"); if(s) Object.assign(cfg, JSON.parse(s)); }catch(e){}
  return cfg;
}
if (url.includes("/wyy-settings")) {
  const m = url.match(/[?&]save=([^&]+)/);
  if (m) {
    try{ store.set("netease_full_cfg", decodeURIComponent(m[1])); }catch(e){}
    $done({status:"HTTP/1.1 200 OK",headers:{"Content-Type":"application/json"},body:"{\"ok\":1}",response:{status:200,headers:{"Content-Type":"application/json"},body:"{\"ok\":1}"}});
  } else if ($request.method === "POST" && $request.body) {
    store.set("netease_full_cfg", $request.body);
    $done({status:"HTTP/1.1 200 OK",headers:{"Content-Type":"application/json"},body:"{\"ok\":1}",response:{status:200,headers:{"Content-Type":"application/json"},body:"{\"ok\":1}"}});
  } else {
    const cfg = loadCfg();
    const groups = {"底部 Tab（开启即隐藏，重启 App 生效）":BOTTOM,"顶部 Tab（开启即显示，推荐始终显示）":TOP,"首页卡片（开启即显示，下拉刷新生效）":HOME};
    let rows = "";
    for (const g in groups) {
      rows += "<h3>"+g+"</h3><div class=card>";
      for (const n of groups[g]) rows += '<div class=row><span>'+n+'</span><input type=checkbox data-k="'+n+'"'+(cfg[n]?" checked":"")+'></div>';
      rows += "</div>";
    }
    let names = "";
    for (const n of ["首页","我的","漫游","笔记","发现"]) names += '<div class=row><span>'+n+'</span><input type=text data-name="'+n+'" placeholder=原名 value="'+(cfg["name_"+n]||"")+'"></div>';
    const html = '<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><title>去广告设置</title>'
      + '<style>body{font-family:-apple-system;background:#eef2f8;margin:0;padding:16px}h3{color:#666;font-size:13px;font-weight:400}.card{background:#fff;border-radius:14px;padding:4px 16px;margin-bottom:8px}.row{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid #eee}.row:last-child{border-bottom:0}input[type=checkbox]{width:44px;height:24px;accent-color:#f33}input[type=text]{border:0;text-align:right;font-size:15px;width:120px}button{width:100%;padding:16px;border:0;border-radius:14px;background:#fff;color:#f33;font-size:16px;margin-top:12px}</style>'
      + '<h2>去广告设置</h2><pre style="white-space:pre-wrap;font-size:12px;color:#666">' + (store.get('netease_full_debug')||'暂无调试信息') + '</pre>' + rows + '<h3>底部 Tab 名称（留空保持原名）</h3><div class=card>' + names + '</div>'
      + '<button onclick="save()">保存</button><button onclick="reset()">恢复默认</button>'
      + '<script>function collect(){var o={};document.querySelectorAll("input[type=checkbox]").forEach(function(i){o[i.dataset.k]=i.checked});document.querySelectorAll("input[type=text]").forEach(function(i){if(i.value)o["name_"+i.dataset.name]=i.value});return o}'
      + 'function save(){fetch(location.pathname+"?save="+encodeURIComponent(JSON.stringify(collect()))).then(function(){alert("已保存，重启网易云生效")})}'
      + 'function reset(){fetch(location.pathname+"?save="+encodeURIComponent("{}")).then(function(){location.reload()})}</script>';
    $done({status:"HTTP/1.1 200 OK",headers:{"Content-Type":"text/html;charset=utf-8"},body:html,response:{status:200,headers:{"Content-Type":"text/html;charset=utf-8"},body:html}});
  }
} else {
  let body = ($response && $response.body) || "";
  try {
    const cfg = loadCfg();
    const isBottom = /link\/home\/framework\/tab/.test(url) && !/top\/tab/.test(url);
    const isTop = /link\/home\/framework\/top\/tab/.test(url);
    const isHome = /homepage\/block\/page|link\/page\/rcmd\//.test(url);
    const nameOf = x => (x && typeof x==="object") ? (x.name||x.title||x.text||x.tabName||x.blockName||"") : "";
    const clean = v => {
      if (Array.isArray(v)) return v.map(clean).filter(x=>{
        if (!x || typeof x!=="object") return true;
        if (x.ad || x.adInfo || x.promotion || x.isAd) return false;
        const n = nameOf(x);
        const bHit = BOTTOM.find(t=>n===t||n.includes(t));
        const tHit = TOP.find(t=>n===t||n.includes(t));
        const hHit = HOME.find(t=>n===t||n.includes(t));
        if (isBottom && bHit && cfg[bHit]) return false;
        if (isTop && tHit && !cfg[tHit]) return false;
        if (isHome && hHit && !cfg[hHit]) return false;
        return true;
      });
      if (v && typeof v==="object") {
        const n = nameOf(v);
        if (n && n.includes("AI写歌")) {
          if (v.name) v.name = "去广告设置";
          if (v.title) v.title = "去广告设置";
          if (v.text) v.text = "去广告设置";
          ["url","link","actionUrl","jumpUrl","scheme"].forEach(k=>{ if (v[k]) v[k] = "https://music.163.com/wyy-settings"; });
          if (!v.url && !v.link && !v.actionUrl) v.url = "https://music.163.com/wyy-settings";
        }
        if ((isBottom||isTop) && cfg["name_"+n]) { if(v.name) v.name=cfg["name_"+n]; if(v.title) v.title=cfg["name_"+n]; }
        for (const k of Object.keys(v)) {
          if (/^(ad|ads|adInfo|advertisement|promotion|banner|popup|redPoint|redpoint)$/i.test(k)) delete v[k];
          else v[k] = clean(v[k]);
        }
      }
      return v;
    };
    const parsed = JSON.parse(body);
    if (isTop || isBottom) {
      const found = [];
      (function walk(v){
        if (Array.isArray(v)) v.forEach(walk);
        else if (v && typeof v==="object") { const n=nameOf(v); if(n && found.indexOf(n)<0) found.push(n); Object.keys(v).forEach(k=>walk(v[k])); }
      })(parsed);
      try{ store.set("netease_full_debug", JSON.stringify(found.slice(0,60))); }catch(e){}
    }
    body = JSON.stringify(clean(parsed));
  } catch(e) {}
  $done({body});
}
