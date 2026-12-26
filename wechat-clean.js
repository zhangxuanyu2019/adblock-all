// 微信公众号去广告 by Brio
let body = $response.body;
try {
  const o = JSON.parse(body);
  if (o && typeof o === "object") {
    if ("advertisement_num" in o) o.advertisement_num = 0;
    if ("advertisement_info" in o) o.advertisement_info = [];
    const clean = v => {
      if (Array.isArray(v)) return v.filter(x => !(x && typeof x === "object" && (x.advertisement_info || x.ad_info || x.is_ad)));
      if (v && typeof v === "object") {
        for (const k of Object.keys(v)) {
          if (/^advertisement_|ad_info|ad_list/i.test(k) && k !== "advertisement_num" && k !== "advertisement_info") delete v[k];
          else v[k] = clean(v[k]);
        }
      }
      return v;
    };
    body = JSON.stringify(clean(o));
  }
} catch(e) {}
$done({ body });
