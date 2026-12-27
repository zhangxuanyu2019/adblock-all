// 网易云音乐去广告内置开关版 by Brio
// 接口参考 githubdulong/Script 的公开规则，在此注明
const url = $request.url;
let body = $response.body;
try {
  const o = JSON.parse(body);
  const clean = v => {
    if (Array.isArray(v)) return v.map(clean).filter(x => !(x && typeof x === "object" && (x.ad || x.adInfo || x.promotion || x.isAd)));
    if (v && typeof v === "object") {
      for (const k of Object.keys(v)) {
        if (/^(ad|ads|adInfo|advertisement|promotion|banner|popup|redPoint|redpoint)$/i.test(k)) delete v[k];
        else v[k] = clean(v[k]);
      }
    }
    return v;
  };
  body = JSON.stringify(clean(o));
} catch(e) {}
$done({ body });
