// 网易云音乐去广告内置开关版（自写脚本，接口参考 Yu9191 / githubdulong/Script，在此注明）
// 侧边栏「AI写歌」入口替换为「去广告设置」，点开可在 App 内调开关。
const store = {
  get(k){ try{ if(typeof $persistentStore!=="undefined") return $persistentStore.read(k); if(typeof $prefs!=="undefined") return $prefs.valueForKey(k); }catch(e){} return null; },
  set(k,v){ try{ if(typeof $persistentStore!=="undefined") return $persistentStore.write(v,k); if(typeof $prefs!=="undefined") return $prefs.setValueForKey(v,k); }catch(e){} }
};
const DEFAULTS = {
  bottomHide:["漫游","关注"],
  bottomNames:{},
  bottomOrder:["首页","搜索","笔记","我的","漫游","发现","关注"],
  topShow:["心动"],
  topNames:{},
  topOrder:["心动","推荐","音乐","播客","听书"],
  homeShow:["雷达歌单","你的专属歌单","私房推荐歌曲","红心相似歌曲"],
  followTip:true,
  followText:"这人没关注你哦"
};
const BOTTOM_ALL=["发现","漫游","笔记","关注","搜索"];
const BOTTOM_NAME_ALL=["首页","搜索","笔记","我的","漫游","发现"];
const TOP_ALL=["心动","音乐","播客","听书","活动 Tab"];
const TOP_NAME_ALL=["心动","推荐","音乐","播客","听书"];
const HOME_ALL=["问候语","每日推荐","推荐歌单","最近常听","音乐合伙人","雷达歌单","排行榜","推荐专属歌单","你的专属歌单","私房推荐歌曲","红心相似歌曲"];
function loadCfg(){
  try{ const raw=store.get("netease_full_config"); if(raw) return Object.assign({},DEFAULTS,JSON.parse(raw)); }catch(e){}
  return JSON.parse(JSON.stringify(DEFAULTS));
}
function saveCfg(c){ store.set("netease_full_config",JSON.stringify(c)); }
function nameOf(o){ if(!o||typeof o!=="object") return ""; return o.name||o.title||o.text||o.tabName||o.blockName||""; }
function rename(o,map){ const n=nameOf(o); if(n&&map[n]){ if(o.name)o.name=map[n]; if(o.title)o.title=map[n]; if(o.text)o.text=map[n]; } }
function matchAny(n,list){ return list.some(x=>n&&n.includes(x)); }

function settingsHtml(cfg){
  const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
  function toggleRow(label,on,group){
    return `<div class="row"><span>${label}</span><label class="sw"><input type="checkbox" data-g="${group}" value="${label}" ${on?"checked":""}><i></i></label></div>`;
  }
  function nameRow(label,group,val){
    return `<div class="row"><span>${label}</span><input class="name" data-g="${group}" data-k="${label}" placeholder="原名" value="${esc(val||"")}"></div>`;
  }
  function orderRows(order,group){
    return order.map((n,i)=>`<div class="row"><span>${n}</span><span><button data-g="${group}" data-i="${i}" data-d="-1">↑</button><button data-g="${group}" data-i="${i}" data-d="1">↓</button></span></div>`).join("");
  }
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>去广告设置</title>
<style>body{margin:0;background:#111;color:#eee;font-family:-apple-system,sans-serif;padding:16px}
h2{font-size:15px;color:#999;font-weight:normal;margin:22px 4px 8px}
.card{background:#1e1e1e;border-radius:14px;overflow:hidden}
.row{display:flex;justify-content:space-between;align-items:center;padding:16px;border-bottom:1px solid #2a2a2a;font-size:17px}
.row:last-child{border-bottom:none}
.note{color:#888;font-size:13px;margin:8px 4px}
.sw input{display:none}.sw i{display:block;width:52px;height:32px;border-radius:16px;background:#444;position:relative;transition:.2s}
.sw i:after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:.2s}
.sw input:checked+i{background:#e60026}.sw input:checked+i:after{left:23px}
input.name{background:none;border:none;color:#eee;text-align:right;font-size:16px;width:45%}
button{background:#333;color:#eee;border:none;border-radius:8px;padding:8px 16px;font-size:16px;margin-left:8px}
.big{width:100%;padding:16px;background:#1e1e1e;border-radius:14px;color:#e60026;font-size:17px;margin-top:26px}
.save{color:#fff;background:#e60026}</style></head><body>
<h2>底部 Tab</h2><div class="card">${BOTTOM_ALL.map(n=>toggleRow(n,cfg.bottomHide.includes(n),"bottomHide")).join("")}</div>
<div class="note">开启即隐藏，重启 App 后生效。</div>
<h2>底部 Tab 名称</h2><div class="card">${BOTTOM_NAME_ALL.map(n=>nameRow(n,"bottomNames",cfg.bottomNames[n])).join("")}</div>
<div class="note">留空保持原名。</div>
<h2>底部 Tab 顺序</h2><div class="card" id="bottomOrder">${orderRows(cfg.bottomOrder,"bottomOrder")}</div>
<div class="note">越靠上越靠左，重启 App 后生效。</div>
<h2>顶部 Tab</h2><div class="card">${TOP_ALL.map(n=>toggleRow(n,cfg.topShow.includes(n),"topShow")).join("")}</div>
<div class="note">开启即显示；推荐始终显示，福利和 AI写歌始终隐藏。</div>
<h2>顶部 Tab 名称</h2><div class="card">${TOP_NAME_ALL.map(n=>nameRow(n,"topNames",cfg.topNames[n])).join("")}</div>
<div class="note">留空保持原名，重启 App 后生效。</div>
<h2>顶部 Tab 顺序</h2><div class="card" id="topOrder">${orderRows(cfg.topOrder,"topOrder")}</div>
<div class="note">越靠上越靠左，重启 App 后生效。</div>
<h2>首页卡片</h2><div class="card">${HOME_ALL.map(n=>toggleRow(n,cfg.homeShow.includes(n),"homeShow")).join("")}</div>
<div class="note">开启即显示，下拉刷新后生效。</div>
<h2>关注列表</h2><div class="card">
<div class="row"><span>显示「没关注你」提示</span><label class="sw"><input type="checkbox" id="followTip" ${cfg.followTip?"checked":""}><i></i></label></div>
<div class="row"><span>提示文字</span><input class="name" id="followText" value="${esc(cfg.followText)}"></div></div>
<div class="note">开启后，没回关你的人会显示提示；文字留空用默认。</div>
<button class="big save" id="save">保存</button>
<button class="big" id="reset">恢复默认</button>
<script>
let cfg=${JSON.stringify(cfg)};
document.querySelectorAll("button[data-g]").forEach(b=>b.onclick=()=>{
  const g=b.dataset.g,i=+b.dataset.i,j=i+(+b.dataset.d);
  if(j<0||j>=cfg[g].length)return;
  [cfg[g][i],cfg[g][j]]=[cfg[g][j],cfg[g][i]];
  fetch("/wyy-settings-save",{method:"POST",body:JSON.stringify(collect())}).then(()=>location.reload());
});
function collect(){
  const c=JSON.parse(JSON.stringify(cfg));
  ["bottomHide","topShow","homeShow"].forEach(g=>{
    c[g]=[...document.querySelectorAll('input[data-g="'+g+'"]:checked')].map(x=>x.value);
  });
  ["bottomNames","topNames"].forEach(g=>{
    c[g]={};
    document.querySelectorAll('input[data-g="'+g+'"]').forEach(x=>{ if(x.value.trim()) c[g][x.dataset.k]=x.value.trim(); });
  });
  c.followTip=document.getElementById("followTip").checked;
  c.followText=document.getElementById("followText").value.trim()||"这人没关注你哦";
  return c;
}
document.getElementById("save").onclick=async()=>{
  await fetch("/wyy-settings-save",{method:"POST",body:JSON.stringify(collect())});
  alert("已保存，重启 App 后生效");
};
document.getElementById("reset").onclick=async()=>{
  await fetch("/wyy-settings-reset",{method:"POST"});
  alert("已恢复默认，重启 App 后生效"); location.reload();
};
</script></body></html>`;
}

(function(){
  const url=($request&&$request.url)||"";
  const cfg=loadCfg();
  if(url.includes("wyy-settings-save")){
    try{ saveCfg(Object.assign({},DEFAULTS,JSON.parse($request.body||"{}"))); }catch(e){}
    $done({status:"HTTP/1.1 200 OK",headers:{"Content-Type":"application/json"},body:'{"ok":1}',response:{status:200,headers:{"Content-Type":"application/json"},body:'{"ok":1}'}});
    return;
  }
  if(url.includes("wyy-settings-reset")){
    saveCfg(JSON.parse(JSON.stringify(DEFAULTS)));
    $done({status:"HTTP/1.1 200 OK",headers:{"Content-Type":"application/json"},body:'{"ok":1}',response:{status:200,headers:{"Content-Type":"application/json"},body:'{"ok":1}'}});
    return;
  }
  if(url.includes("wyy-settings")){
    const html=settingsHtml(cfg);
    $done({status:"HTTP/1.1 200 OK",headers:{"Content-Type":"text/html;charset=utf-8"},body:html,response:{status:200,headers:{"Content-Type":"text/html;charset=utf-8"},body:html}});
    return;
  }
  let body=($response&&$response.body)||"";
  let obj;
  try{ obj=JSON.parse(body); }catch(e){ $done({}); return; }
  const isBottom=url.includes("link/home/framework/tab")&&!url.includes("top/tab");
  const isTop=url.includes("link/home/framework/top/tab");
  const isHome=url.includes("homepage/block/page")||url.includes("link/page/rcmd/");
  const isFollow=url.includes("user/follow/users/mixed/get");
  function walk(v){
    if(Array.isArray(v)){
      let arr=v.filter(item=>{
        const n=nameOf(item);
        if(!n) return true;
        if(isBottom&&matchAny(n,cfg.bottomHide)) return false;
        if(isTop){
          if(matchAny(n,["福利","AI写歌","年报","免费听"])) return false;
          if(matchAny(n,["推荐"])) return true;
          if(matchAny(n,TOP_ALL)&&!matchAny(n,cfg.topShow)) return false;
        }
        if(isHome&&matchAny(n,HOME_ALL)&&!matchAny(n,cfg.homeShow)) return false;
        return true;
      });
      const order=isBottom?cfg.bottomOrder:(isTop?cfg.topOrder:null);
      if(order&&arr.some(x=>matchAny(nameOf(x),order))){
        arr.sort((a,b)=>{
          const ia=order.findIndex(x=>nameOf(a).includes(x));
          const ib=order.findIndex(x=>nameOf(b).includes(x));
          return (ia<0?99:ia)-(ib<0?99:ib);
        });
      }
      arr.forEach(walk);
      return arr;
    }
    if(v&&typeof v==="object"){
      const n=nameOf(v);
      if(n&&n.includes("AI写歌")&&url.includes("link/position/show/resource")){
        if(v.name)v.name="去广告设置";
        if(v.title)v.title="去广告设置";
        if(v.text)v.text="去广告设置";
        ["url","link","actionUrl","jumpUrl","scheme"].forEach(k=>{ if(v[k])v[k]="https://music.163.com/wyy-settings"; });
        if(!v.url&&!v.link&&!v.actionUrl)v.url="https://music.163.com/wyy-settings";
      }
      if(isBottom)rename(v,cfg.bottomNames);
      if(isTop)rename(v,cfg.topNames);
      if(isFollow&&cfg.followTip&&(v.mutualFollow===false||v.isMutualFollow===false||v.followed===false)){
        v.followTip=cfg.followText;
      }
      if(url.includes("link/position/show/resource")){
        for(const k of Object.keys(v)){
          if(v[k]==="AI写歌") v[k]="去广告设置";
        }
      }
      for(const k of Object.keys(v)){
        if(/^(ad|ads|advert|promotion|banner|popup)$/i.test(k)){ delete v[k]; continue; }
        v[k]=walk(v[k]);
      }
      return v;
    }
    return v;
  }
  obj=walk(obj);
  $done({body:JSON.stringify(obj)});
})();
