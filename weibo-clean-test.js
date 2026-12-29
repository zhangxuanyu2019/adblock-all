// 微博净化【测试版 v2】for Quantumult X / Surge / Loon
// 在 v1 通用清理基础上，参考公开规则的接口覆盖面扩围，并加开关。
// 只删广告/推广内容，不碰账号、会员权益和正常博文。解析失败原样放行。
// 测试重点：新接口有没有误伤（页面空白、按钮消失、评论加载不出）。

const CONFIG = {
  removeRelated: true,        // 详情页相关推荐 / 好物种草 / 关注博主模块
  removeCommentRecommend: true, // 评论区推荐内容
  removeProfilePromo: true,   // 个人页推广模块（创作者中心轮播、为你推荐、VIP 栏等）
  removeTopPromo: true,       // 首页顶部签到/直播等推广入口（只删带推广标记的）
  blockUserIds: [],           // 屏蔽指定用户 id，例：["1234567890"]
};

const AD_KEYS = new Set([
  "ad", "ads", "advert", "advertisement", "advertising",
  "promotion", "promotions", "splash", "startupad",
  "commercial", "marketing", "ad_info", "adinfo", "ad_data",
]);

const RELATED_TEXT = /相关推荐|好物种草|关注博主|为你推荐|可能感兴趣|创作者中心|用户任务|签到|直播推荐/;
const MAX_DEPTH = 40;

function urlPath() {
  try { return ($request && $request.url) || ""; } catch (e) { return ""; }
}

function isBlockedUser(item) {
  if (!CONFIG.blockUserIds.length || !item || typeof item !== "object") return false;
  const uid = item.user && (item.user.id || item.user.idstr);
  return uid != null && CONFIG.blockUserIds.includes(String(uid));
}

function hasAdMarker(item) {
  if (!item || typeof item !== "object") return false;
  if (item.promotion && typeof item.promotion === "object") return true;
  if (item.ad_marked === true || item.is_ad === true || item.is_ad === 1) return true;
  if (item.ad_state || item.adState || item.ad_type) return true;
  const typeName = [item.mblogtypename, item.typename, item.type_name, item.card_type_name]
    .filter((v) => typeof v === "string").join(" ");
  if (/广告|推广|热推/.test(typeName)) return true;
  if (item.mblog && hasAdMarker(item.mblog)) return true;
  if (item.data && typeof item.data === "object" && !Array.isArray(item.data) && hasAdMarker(item.data)) return true;
  return false;
}

function isRelatedCard(item, path) {
  if (!item || typeof item !== "object") return false;
  const title = [item.title, item.name, item.desc, item.header && item.header.title]
    .filter((v) => typeof v === "string").join(" ");
  if (!RELATED_TEXT.test(title)) return false;
  if (/comments\/build_comments/.test(path)) return CONFIG.removeCommentRecommend;
  if (/profile\/(me|container_timeline)/.test(path)) return CONFIG.removeProfilePromo;
  if (/checkin\/show|groups\/allgroups|client\/publisher_list|push\/active/.test(path)) return CONFIG.removeTopPromo;
  return CONFIG.removeRelated;
}

function clean(node, depth, path) {
  if (depth > MAX_DEPTH || node === null || typeof node !== "object") return node;
  if (Array.isArray(node)) {
    return node
      .filter((item) => !hasAdMarker(item) && !isBlockedUser(item) && !isRelatedCard(item, path))
      .map((item) => clean(item, depth + 1, path));
  }
  for (const key of Object.keys(node)) {
    if (AD_KEYS.has(key.toLowerCase())) delete node[key];
    else node[key] = clean(node[key], depth + 1, path);
  }
  return node;
}

try {
  const body = $response.body;
  if (!body) $done({});
  else $done({ body: JSON.stringify(clean(JSON.parse(body), 0, urlPath())) });
} catch (e) {
  $done({});
}
