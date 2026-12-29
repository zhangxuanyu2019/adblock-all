// 微博净化 for Quantumult X / Surge / Loon
// 只删广告/推广内容：开屏、信息流推广博文、评论区推广、热推卡片。
// 不碰账号、会员、关注关系和正常博文。解析失败原样放行。

const AD_KEYS = new Set([
  "ad", "ads", "advert", "advertisement", "advertising",
  "promotion", "promotions", "splash", "startupad",
  "commercial", "marketing", "ad_info", "adinfo",
]);

const MAX_DEPTH = 40;

function hasAdMarker(item) {
  if (!item || typeof item !== "object") return false;
  // 推广博文的典型标记
  if (item.promotion && typeof item.promotion === "object") return true;
  if (item.ad_marked === true || item.is_ad === true || item.is_ad === 1) return true;
  if (item.ad_state || item.adState) return true;
  const typeName = [item.mblogtypename, item.typename, item.type_name]
    .filter((v) => typeof v === "string")
    .join(" ");
  if (/广告|推广|热推/.test(typeName)) return true;
  // 卡片结构：card 里的 mblog 带推广标记时整张卡一起删
  if (item.mblog && hasAdMarker(item.mblog)) return true;
  if (item.data && typeof item.data === "object" && hasAdMarker(item.data)) return true;
  return false;
}

function clean(node, depth) {
  if (depth > MAX_DEPTH || node === null || typeof node !== "object") {
    return node;
  }
  if (Array.isArray(node)) {
    return node
      .filter((item) => !hasAdMarker(item))
      .map((item) => clean(item, depth + 1));
  }
  for (const key of Object.keys(node)) {
    if (AD_KEYS.has(key.toLowerCase())) {
      delete node[key];
    } else {
      node[key] = clean(node[key], depth + 1);
    }
  }
  return node;
}

try {
  const body = $response.body;
  if (!body) {
    $done({});
  } else {
    const obj = JSON.parse(body);
    $done({ body: JSON.stringify(clean(obj, 0)) });
  }
} catch (e) {
  $done({});
}
