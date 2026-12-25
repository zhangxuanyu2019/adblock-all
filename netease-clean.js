// 网易云音乐净化 by Brio for Quantumult X
// 只删广告/推广字段，不碰播放、会员、账号数据
let body = $response.body;
try {
  let obj = JSON.parse(body);
  const adKeys = ["ad","ads","advert","advertisement","banner","banners","popup","popups","promotion","promotions","splash","startupAd","commercial","marketing"];
  function clean(o){
    if(Array.isArray(o)){
      return o.filter(i=>{
        if(i && typeof i==="object"){
          const t = JSON.stringify(i).toLowerCase();
          if(i.isAd||i.adType||i.type==="ad"||i.type==="advertisement") return false;
        }
        return true;
      }).map(clean);
    }
    if(o && typeof o==="object"){
      for(const k of Object.keys(o)){
        if(adKeys.includes(k)){ delete o[k]; continue; }
        o[k]=clean(o[k]);
      }
    }
    return o;
  }
  obj = clean(obj);
  body = JSON.stringify(obj);
} catch(e) {}
$done({body});
