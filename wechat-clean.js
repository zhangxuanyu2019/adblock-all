// 微信公众号去广告 by Brio
let body = $response.body;
try {
  const o = JSON.parse(body);
  if (o && typeof o === "object") {
    const clean = v => {
      if (Array.isArray(v)) return v.filter(x => !(x && typeof x === "object" && (x.advertisement_info || x.ad_info || x.is_ad)));
      if (v && typeof v === "object") {
        for (const k of Object.keys(v)) {
          if (/advertisement|ad_info|ad_list|ads$/i.test(k)) delete v[k];
          else v[k] = clean(v[k]);
        }
      }
      return v;
    };
    body = JSON.stringify(clean(o));
  }
} catch(e) {}
$done({ body });
