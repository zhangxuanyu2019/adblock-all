// 微信公众号去广告 by Brio
let body = $response.body;
try {
  const o = JSON.parse(body);
  const clean = v => {
    if (Array.isArray(v)) return v.map(clean);
    if (v && typeof v === "object") {
      for (const k of Object.keys(v)) {
        if (k === "advertisement_num") v[k] = 0;
        else if (/advertisement_info|ad_info|ad_list/i.test(k)) v[k] = Array.isArray(v[k]) ? [] : {};
        else v[k] = clean(v[k]);
      }
    }
    return v;
  };
  body = JSON.stringify(clean(o));
} catch(e) {}
$done({ body });
