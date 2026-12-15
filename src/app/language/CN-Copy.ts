// cn.ts
import type { Translation } from './Language-Types';
import {WEDDING_DATE, RSVP_CUTOFF_DATE, CHINESE_THREE, CHINESE_FOUR, CHINESE_FIVE} from './LangaugeAndTimeConstants'
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export const zh: Translation = {
  NAV_LINKS: [
    { label: "细节", id: "details"}, //✅
    { label: "日程", id: "schedule" }, //✅
    { label: "交通", id: "travel" }, //✅
    { label: "礼金", id: "registry" }, //✅
    { label: "常见问题", id: "faq" },//✅
  ], 
  SCHEDULE: [
  // { time: "2:30 PM", event: "宾客入场与入住", detail: "园区内住宿开放办理入住。请先放下行李，稍作安顿，准备迎接接下来的精彩活动。" }, NOT NEEDED AS WE ARE PROVIDING TRANSPORTATION FROM MELBOURNE CBD //✅
  { time: "13:40", event: "酒店门口集合", detail: "大巴车将于13:45准时出发。需要乘坐大巴的宾客请提前上车入座，以免耽误行程，感谢您的支持与配合！" }, //Bus meeting Time ✅
  { time: "15:30", event: "婚礼仪式", detail: "仪式将在葡萄园礼拜堂（Vineyard Chapel）举行，于下午15:30准时开始（届时将关闭大门）。请尽量在下午15:00前抵达，以便有充裕的时间安顿就座。" },//Ceremony ✅
  { time: "16:00", event: "集体合影", detail: "仪式结束后，请大家稍作留步，我们一起合影留念，记录这美好时刻。" },//Group Photos ✅
  { time: "16:30", event: "精美茶歇、鸡尾酒与酒庄品酒", detail: "请尽情享用一小时饮品，含招牌迎宾鸡尾酒（有不含酒精的）与精致小点。与此同时，酒庄品酒室（Cellar Door）将开放，欢迎各位前往品鉴葡萄酒。" },//Canapés, Cocktails & Wine Tasting ✅
  { time: "17:30", event: "晚宴入场", detail: "请移步至主宴会厅，一同欢迎新郎新娘入场。" }, //Reception Arrival ✅
  { time: "22:00", event: "婚宴结束", detail: "婚礼圆满落幕，感谢各位宾客的莅临与陪伴。大巴车将于22:10从雅拉谷 Immerse 庄园出发，返回墨尔本小皇后街希尔顿酒店。请需乘车的宾客提前上车就座，感谢您的配合。" }//End and bus ✅
],
  FAQS: [
    { question: "我需要最晚什么时候回复是否出席？", answer: "请最晚于RSVP_CUTOFF_DISPLAY（婚礼前两个月）回复确认，这将帮助我们确定餐饮、座位及大巴等安排。" }, //✅
    { question: "我有特殊饮食需求——该怎么办？", answer: "请在回复是否出席时一并注明您的饮食需求（如提前告知，婚礼场地能满足大多数需求）。我们希望每位宾客都能被悉心照顾到！" }, //✅
    { question: "我可以携带一位同伴吗？", answer: "请注意，仅请柬上注明的宾客可以出席。如您希望携带一位同伴，请与我们任意一人联系，我们会尽力将其加入邀请名单。" }, //✅
    { question: "着装要求是什么？", answer: "半正式着装，包括中式正装，西装（领带可选）或鸡尾酒会礼服。当地正值冬季，请注意保暖！为尊重新娘，请避免穿着白色、象牙色或红色服装。" }, //✅
    { question: "如果天气不好怎么办？", answer: "我们的仪式和婚宴均安排在室内，并配有暖气。无论天气如何，庆典都将如期举行。" }, //✅
    { question: "我应该几点到达？", answer: "从中国远道而来的宾客请于13:45统一从酒店乘坐包车出发，预计于15:00前抵达庄园。如不乘坐包车，建议您于15:00前到达。" }, //✅
    { question: "场地有停车位吗？", answer: "Immerse 庄园内设有停车场，请参阅地图了解具体位置及指引。" }, //✅
    { question: "仪式期间可以拍照吗？", answer: "请勿拍照或录像，我们的摄影师与摄像师将完整记录每一个瞬间，后续也会将照片与视频分享给各位来宾。婚宴期间非常欢迎大家拍照留念。" } //✅
  ],  //✅
  NAV: {
    SWITCH_LANGUAGE:"Switch Language", //✅
    SWITCH_LANGUAGE_SHORT:"EN", //✅
    RSVP:"期待回复"  //RSVP ✅
  },
  MAIN: {
    HEADERS: {
      THE_DAY: "婚礼当日",  //✅
      GETTING_HERE: "交通指引", //✅
      GIFT_REGISTRY: "礼金与礼物", //✅
      QUESTIONS: "常见问题" //✅
    },
    TEXT: {
      ORDER_OF_EVENTS: "婚礼流程",  //✅
      VENUE_DESCRIPTION: "Immerse 庄园位于雅拉谷，是一座迷人的庄园，拥有开阔绵延的葡萄园全景、郁郁葱葱的花园，以及优雅且适合冬季使用的空间，是我们婚礼庆典的完美场地。",//✅
      VENUE_LOCATION: [
        "场地位于 ", 
        "，距离墨尔本中央商务区（CBD）约一小时车程。"
      ],//✅
      ACCOMMODATION_TRAVEL_HEADING: "住宿与包车服务", //✅
      ACCOMMODATION_TRAVEL_DETAILS: [
        "我们很高兴为从墨尔本中央商务区（CBD）出发的宾客提供免费往返包车，以便大家尽情庆祝。请注意，",
        "您的住宿和交通均已安排妥当",
        "。您将入住 ",
        "墨尔本小皇后街希尔顿酒店（Hilton Melbourne Little Queen Street）",
        "。包车将在该酒店进行接送。",
      ], //✅
      ACCOMMODATION_TRAVEL_DETAILS_DEPARTURE_HEADING: "出发信息", //✅
      ACCOMMODATION_TRAVEL_DETAILS_DEPARTURE_DETAILS: "请于13:40 在酒店门口上车，大巴车将于下午13:45 从墨尔本小皇后街希尔顿酒店门口准时出发", //✅
      ACCOMMODATION_TRAVEL_DETAILS_RETURN_HEADING: "返程信息",//✅
      ACCOMMODATION_TRAVEL_DETAILS_RETURN_DETAILS: "晚上 22:10 从雅拉谷 Immerse 庄园出发，返回墨尔本小皇后街希尔顿酒店", //✅
      GIFTS_REGISTRY: "礼金与礼物", //✅
      GIFTS_REGISTRY_DECLINED: ["我们更希望您能轻松前来，共享这份喜悦。", 
        "为了表达我们的心意，还请您不必准备礼物或红包。", //This will be colored and bold the main page 
        "对我们而言，您的出席、欢笑，以及与我们共同分享这份喜悦，就是让这一天变得完美的最好礼物。"], //✅
      FREQUENTLY_ASKED_QUESTIONS: "常见问题", //✅
      STILL_HAVE_QUESTIONS: "仍有疑问？欢迎随时致电或留言联系我们。", //✅
      GET_IN_TOUCH: "与我们联系", //✅
    }
  },
  RSVP: {
    SEARCH: {
      INTRO: "请查收您的请柬，并确认您和家庭成员的出席情况。", //✅
      FIRST_NAME: "姓氏", //Switched due to normal way of writing names. Matches Database //✅
      LAST_NAME: "名字",  //Switched due to normal way of writing names. Matches Database //✅
      BTN: "查找我的邀请函", //✅
      NOT_FOUND: "未找到该姓名的宾客。请检查拼写是否正确 —— 如果仍有问题，请直接与我们联系。", //✅
      MISSING_NAME: "请输入姓氏和名字。",//✅
      CANT_FIND: "找不到您的邀请函？", //✅
      DEADLINE_LABEL: "回复截止日期", //✅
    },
    FORM: {
      YOUR_INVITATION: "您的专属邀请函", //✅
      INTRO: "请确认下方每位宾客的出席情况及饮食需求。只有在页面底部点击确认后，更改才会被保存。", //✅
      BTN_ATTENDING: "出席",  //✅
      BTN_DECLINE: "无法出席", //✅
      DIETARY_LABEL: "饮食要求", //✅
      DIETARY_HINT: "过敏、忌口或特定偏好（若无则保持空白）", //✅ //Allergies, intolerances, or preferences (leave blank if none)
      DIETARY_NONE: "无特殊要求", //✅
      BTN_CONFIRM: "确认回复", //✅
      BTN_SAVE: "保存修改", //✅
      NOT_ME: "不是您的家庭信息？重新搜索", //✅
      PAST_CUTOFF_FORM: (date: string) => `回复截止日期已过（${date}）。如需修改，请`, //✅
      PAST_CUTOFF_LINK: "直接与我们联系", //✅
      VALIDATE_REMAINING: (n: number) =>  `${n === 1 ? "请为另外一个宾客选择出席或谢绝。" : `请为其他 ${n} 位宾客选择出席或谢绝。`}` //✅ 
    },
    CONFIRMATION: {
      HERO_MESSAGE: "已确认", //✅
      CONFIRMED_HEADING: "非常感谢!", //✅
      MSG_ATTENDING: (n: number) => `${n === 1 ? "我们非常期待在2027年7月10日与您共庆这一美好时刻!" :  n === 2 ? "我们非常期待在2027年7月10日与您们两位一同庆祝。" : n === 3 ? `我们非常期待在2027年7月10日与您们${CHINESE_THREE}位一同庆祝。` : n === 4 ? `我们非常期待在2027年7月10日与您们${CHINESE_FOUR}位一同庆祝。` : `我们非常期待在2027年7月10日与您们${CHINESE_FIVE}位一同庆祝。`}`,//✅
      MSG_DECLINED: "很抱歉您无法出席。非常感谢您告知我们。",//✅
      BTN_EDIT: "修改我的回复", //✅
      NOT_MY_RSVP: "不是您的信息？重新搜索",//✅
      CHANGES_UNTIL: "允许修改截止至",//✅
    },
    STATUS: {
      ATTENDING: "出席", //✅
      DECLINED: "无法出席", //✅
      PENDING: "待定", //✅
    },
    SYSTEM: {
      LOADING: "加载中…",//✅
      ERROR_GENERIC: "出错了。请重试。如果问题依然存在，请直接与我们联系。", //✅
      ERROR_SAVE: "保存您的回复时出错了，请重试。如果问题依然存在，请直接与我们联系。", //✅
    },
  },
  DATES: {
    WEDDING_DATE: format(WEDDING_DATE, 'PPP', { locale: zhCN }), //✅
    CUTOFF_RSVP_DATE: format(RSVP_CUTOFF_DATE, 'PPP', { locale: zhCN }),  //✅
  },
  LOCATION:{
    VENUE_NAME: "雅拉谷 Immerse 庄园",  //✅
  },
  INVITATION: {
    INVITATION_HEADER: ["诚挚的邀请您", "参加我们的婚礼"],  //✅
    REPLY_BY: ["请在","之前回复"],  //✅
    SCAN_TO_RSVP: ["请点击这里，"," 或是扫描二维码在我们的婚礼网站上回复出席情况"],  //✅["Please click here", "or scan to RSVP on our wedding website."], //✅
    CEREMONY_COMMENCEMENT: ["仪式将于15:30开始"], //✅
    RECEPTION_TO_FOLLOW: "随后将举行晚宴",//Reception to follow ✅
    DETAILS_HEADER: "细节", //✅
    DETAILS_BODY: "如需了解更多关于婚礼仪式、晚宴、交通指引、着装要求及住宿的信息，请访问我们的网站:" //✅
  },
  MAIN_PAGE: {
    CELEBRATE_MSG: "我们迫不及待地想和你们一起庆祝!", //We can't wait to celebrate with you! ✅
    DAYS: "天",  //✅
    HOURS: "小时",  //✅
    MINUTES: "分钟",  //✅
    SECONDS: "秒"  //✅
  }
};
