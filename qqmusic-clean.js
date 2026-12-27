// QQ音乐去广告脚本：删除响应中的广告字段（2026-12-27）
let body = $response.body;
try {
  let obj = JSON.parse(body);
  const clean = (o) => {
    if (Array.isArray(o)) return o.filter(i => !(i && typeof i === 'object' && (i.is_ad || i.ad_type || i.adType))).map(clean);
    if (o && typeof o === 'object') {
      for (const k of Object.keys(o)) {
        if (/^(ad|ads|advert|advertisement|splash|popup|banner_ad|promotion_ad)/i.test(k)) delete o[k];
        else o[k] = clean(o[k]);
      }
    }
    return o;
  };
  body = JSON.stringify(clean(obj));
} catch (e) {}
$done({ body });
