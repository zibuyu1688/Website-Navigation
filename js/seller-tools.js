// Each entry shares one destination, with Chinese and English labels in that order.
const sellerTools = {
  ip: [
    {
      id: 'patentStar',
      subcategory: 'patent_search',
      title: ['专利之星', 'Patent Star'],
      description: ['按名称、分类或专利号检索', 'Search by title, class or patent number'],
      url: 'https://www.patentstar.com.cn/',
      tags: ['中国专利查询', '查专利', '发明', '实用新型', '外观专利', '专利检索'],
    },
    {
      id: 'cnfile',
      subcategory: 'patent_apply',
      title: ['中国专利申请', 'CNIPA Patent Filing'],
      description: ['登录办理专利申请、缴费和查询', 'Sign in to file, pay or check status'],
      url: 'https://cponline.cnipa.gov.cn/',
      tags: [
        '中国',
        '国家知识产权局',
        '注册专利',
        '专利注册',
        '申请专利',
        '专利业务办理系统',
        '外观专利',
        '实用新型',
      ],
    },
    {
      id: 'cns',
      subcategory: 'mark_search',
      title: ['中国商标查询', 'China Trademark Search'],
      description: ['查询商标申请及注册信息', 'Look up trademark records in China'],
      url: 'https://sbj.cnipa.gov.cn/trademark-query',
      tags: ['中国商标网', '商标局', '查商标', '品牌查询', 'CNIPA'],
    },
    {
      id: 'cnt',
      subcategory: 'mark_apply',
      title: ['中国商标注册', 'China Trademark Filing'],
      description: ['选择新系统，登录提交申请', 'Use the new online filing system'],
      url: 'https://sbj.cnipa.gov.cn/trademark-apply',
      tags: ['中国商标网', '商标网上申请', '商标局', '注册商标', 'CNIPA'],
    },
    {
      id: 'gps',
      subcategory: 'patent_search',
      title: ['Google Patents', 'Google Patents'],
      description: ['按产品词检索多国专利', 'Search patents by product or applicant'],
      url: 'https://patents.google.com/',
      tags: ['谷歌专利', '查专利', '全球专利', '专利检索', '美国专利'],
    },
    {
      id: 'uspat',
      subcategory: 'patent_search',
      title: ['美国专利查询', 'US Patent Search'],
      description: ['检索美国专利及公开申请', 'Search US patents and applications'],
      url: 'https://www.uspto.gov/patents/search/patent-public-search',
      tags: ['USPTO', '美国专利检索', 'Patent', 'Public', 'Search', '外观专利'],
    },
    {
      id: 'patentscope',
      subcategory: 'patent_search',
      title: ['WIPO 专利检索', 'WIPO PATENTSCOPE'],
      description: ['检索 PCT 公开申请及专利文献', 'Search PCT and other patent records'],
      url: 'https://www.wipo.int/zh/web/patentscope',
      tags: ['PATENTSCOPE', '国际专利查询', '世界知识产权组织'],
    },
    {
      id: 'espacenet',
      subcategory: 'patent_search',
      title: ['欧洲专利检索', 'EPO Espacenet'],
      description: ['从欧洲专利局进入全球专利库', 'Access Espacenet through the EPO'],
      url: 'https://www.epo.org/en/searching-for-patents/technical/espacenet',
      tags: ['Espacenet', '欧洲专利查询', 'EPO'],
    },
    {
      id: 'ukpat',
      subcategory: 'patent_search',
      title: ['英国专利查询', 'UK Patent Search'],
      description: ['查英国专利及申请信息', 'Find UK patents and applications'],
      url: 'https://www.gov.uk/search-for-patent',
      tags: ['UKIPO', '查专利'],
    },
    {
      id: 'usPatentCenter',
      subcategory: 'patent_apply',
      title: ['美国专利申请', 'US Patent Center'],
      description: ['查看账号要求并进入申请系统', 'Review account requirements and file'],
      url: 'https://www.uspto.gov/patents/apply/patent-center',
      tags: ['USPTO', '申请专利', '注册专利', 'Patent', 'Center'],
    },
    {
      id: 'epct',
      subcategory: 'patent_apply',
      title: ['PCT 国际申请', 'WIPO ePCT'],
      description: ['登录 ePCT 提交和管理国际申请', 'File and manage PCT applications'],
      url: 'https://pct.wipo.int/ePCT/',
      tags: ['国际专利申请', '注册专利', 'WIPO', '世界知识产权组织'],
    },
    {
      id: 'epo',
      subcategory: 'patent_apply',
      title: ['欧洲专利申请', 'EPO Online Filing'],
      description: ['查看欧洲专利局在线提交方式', 'Explore filing options at the EPO'],
      url: 'https://www.epo.org/en/applying/myepo-services/file-with-us',
      tags: ['EPO', '申请专利', '注册专利'],
    },
    {
      id: 'ukfilepat',
      subcategory: 'patent_apply',
      title: ['英国专利申请', 'UK Patent Filing'],
      description: ['查申请步骤、文件与费用', 'Review filing steps, forms and fees'],
      url: 'https://www.gov.uk/patent-your-invention',
      tags: ['UKIPO', '申请专利', '注册专利'],
    },
    {
      id: 'ustm',
      subcategory: 'mark_search',
      title: ['美国商标查询', 'US Trademark Search'],
      description: ['按品牌名称检索美国商标', 'Search US trademarks by brand'],
      url: 'https://tmsearch.uspto.gov/search/',
      tags: ['USPTO', '查商标', '美国品牌'],
    },
    {
      id: 'gb',
      subcategory: 'mark_search',
      title: ['全球品牌数据库', 'WIPO Global Brand Database'],
      description: ['按名称或图形检索多国商标', 'Search trademarks by name or image'],
      url: 'https://www.wipo.int/zh/web/global-brand-database',
      tags: ['WIPO', '国际商标查询', '查商标'],
    },
    {
      id: 'uk',
      subcategory: 'mark_search',
      title: ['英国商标查询', 'UK Trademark Search'],
      description: ['查找相似名称或图案的商标', 'Find similar UK names and logos'],
      url: 'https://www.gov.uk/search-for-trademark',
      tags: ['UKIPO', '英国', '查商标'],
    },
    {
      id: 'ustf',
      subcategory: 'mark_apply',
      title: ['美国商标申请', 'US Trademark Filing'],
      description: ['查看申请要求并进入商标中心', 'Find USPTO requirements and filing links'],
      url: 'https://www.uspto.gov/trademarks/apply',
      tags: ['USPTO', 'Trademark', 'Center', '美国商标注册', '注册商标'],
    },
    {
      id: 'wipo',
      subcategory: 'mark_apply',
      title: ['马德里商标体系', 'WIPO Madrid System'],
      description: ['查看国际商标注册条件和流程', 'Explore international trademark filing'],
      url: 'https://www.wipo.int/zh/web/madrid-system',
      tags: ['WIPO', '马德里体系', '注册商标', '国际商标申请'],
    },
    {
      id: 'ukfile',
      subcategory: 'mark_apply',
      title: ['英国商标注册', 'UK Trademark Filing'],
      description: ['查注册流程、费用与申请入口', 'Review UK fees and start a filing'],
      url: 'https://www.gov.uk/how-to-register-a-trade-mark',
      tags: ['英国商标申请', '注册商标', 'UKIPO'],
    },
    {
      id: 'gd',
      subcategory: 'design_search',
      title: ['全球外观设计库', 'WIPO Global Design Database'],
      description: ['检索产品造型与包装外观记录', 'Find product and packaging designs'],
      url: 'https://www.wipo.int/zh/web/global-design-database/index',
      tags: ['外观设计查询', '外观专利查询', 'WIPO', '外观检索'],
    },
    {
      id: 'ukdesign',
      subcategory: 'design_search',
      title: ['英国外观查询', 'UK Design Search'],
      description: ['检索英国注册外观设计', 'Look up registered UK designs'],
      url: 'https://www.gov.uk/search-registered-design',
      tags: ['外观专利', '英国外观设计查询', 'UKIPO'],
    },
    {
      id: 'hague',
      subcategory: 'design_apply',
      title: ['海牙外观设计体系', 'WIPO Hague System'],
      description: ['查看外观设计国际注册流程', 'Explore international design registration'],
      url: 'https://www.wipo.int/zh/web/hague-system',
      tags: ['WIPO', '国际外观专利申请', '海牙体系'],
    },
    {
      id: 'ukdesapp',
      subcategory: 'design_apply',
      title: ['英国外观注册', 'UK Design Filing'],
      description: ['查看英国外观设计注册要求', 'Review UK design filing requirements'],
      url: 'https://www.gov.uk/register-a-design',
      tags: ['英国外观专利申请', 'UKIPO'],
    },
    {
      id: 'ama',
      subcategory: 'protection',
      title: ['亚马逊品牌备案', 'Amazon Brand Registry'],
      description: ['核对备案条件，登录管理品牌', 'Check eligibility and enroll a brand'],
      url: 'https://sell.amazon.com/brand-registry',
      tags: ['Amazon', '品牌保护', '品牌注册'],
    },
    {
      id: 'amazonbrand',
      subcategory: 'protection',
      title: ['亚马逊侵权举报', 'Amazon IP Report'],
      description: ['权利人提交知识产权侵权通知', 'Report IP infringement as a rights holder'],
      url: 'https://www.amazon.com/report/infringement',
      tags: ['Amazon', '侵权投诉', '版权', '维权'],
    },
    {
      id: 'ali',
      subcategory: 'protection',
      title: ['淘天知识产权保护', 'Taobao & Tmall IPP'],
      description: ['提交淘宝、天猫知识产权投诉', 'Report IP issues on Taobao or Tmall'],
      url: 'https://ipp.alibabagroup.com/',
      tags: ['阿里巴巴', '侵权投诉', '版权', '维权'],
    },
  ],
  seller_hubs: [
    {
      id: 'alibaba',
      subcategory: 'domestic',
      title: ['1688 商家后台', '1688 Seller Center'],
      description: ['登录管理商品、订单和店铺', 'Sign in to manage a wholesale store'],
      url: 'https://work.1688.com/',
      tags: ['阿里巴巴', '卖家工作台'],
    },
    {
      id: 'tb',
      subcategory: 'domestic',
      title: ['千牛工作台', 'Qianniu'],
      description: ['登录管理淘宝店铺和订单', 'Manage Taobao listings and orders'],
      url: 'https://myseller.taobao.com/',
      tags: ['淘宝', '天猫', '卖家中心'],
    },
    {
      id: 'pdd',
      subcategory: 'domestic',
      title: ['拼多多商家后台', 'Pinduoduo Sellers'],
      description: ['商家入驻与店铺管理', 'Open and manage a Pinduoduo store'],
      url: 'https://mms.pinduoduo.com/',
      tags: ['拼多多', 'PDD', '商户登录'],
    },
    {
      id: 'jd',
      subcategory: 'domestic',
      title: ['京麦工作台', 'JD Seller Center'],
      description: ['京东商家登录和入驻', 'Sign in or start selling on JD'],
      url: 'https://shop.jd.com/',
      tags: ['京东', '商家中心'],
    },
    {
      id: 'dou',
      subcategory: 'livestream',
      title: ['抖店', 'Douyin Shop'],
      description: ['开通抖音店铺，管理商品', 'Open and manage a Douyin store'],
      url: 'https://fxg.jinritemai.com/',
      tags: ['抖音小店', '直播带货'],
    },
    {
      id: 'xhs',
      subcategory: 'livestream',
      title: ['小红书千帆', 'Xiaohongshu Sellers'],
      description: ['小红书商家入驻与店铺运营', 'Access the Xiaohongshu seller portal'],
      url: 'https://ark.xiaohongshu.com/',
      tags: ['小红书', 'RED', '商家后台'],
    },
    {
      id: 'wx',
      subcategory: 'livestream',
      title: ['微信小店', 'WeChat Shop'],
      description: ['扫码进入微信视频号店铺', 'Sign in to the WeChat shop dashboard'],
      url: 'https://channels.weixin.qq.com/shop/',
      tags: ['微信', '视频号小店', '直播'],
    },
    {
      id: 'ks',
      subcategory: 'livestream',
      title: ['快手小店', 'Kuaishou Shop'],
      description: ['店主和员工登录管理店铺', 'Store owner and staff login'],
      url: 'https://s.kwaixiaodian.com/',
      tags: ['快手', '商家后台'],
    },
  ],
  sourcing: [
    {
      id: 'ywg',
      subcategory: 'wholesale',
      title: ['义乌购', 'Yiwugo'],
      description: ['按市场和类目寻找批发商', 'Find wholesalers in Yiwu markets'],
      url: 'https://www.yiwugo.com/',
      tags: ['义乌小商品', '拿货', '供应商'],
    },
    {
      id: 'cnshop',
      subcategory: 'wholesale',
      title: ['义乌小商品城', 'Chinagoods'],
      description: ['搜索义乌商铺、商品与档口', 'Browse Yiwu shops and products'],
      url: 'https://www.chinagoods.com/',
      tags: ['Chinagoods', '批发', '进货', '工厂'],
    },
  ],
  marketing: [
    {
      id: 'gads',
      subcategory: 'creative',
      title: ['Google 广告透明度', 'Google Ads Transparency'],
      description: ['按品牌或域名查看广告素材', 'Find ads by advertiser or domain'],
      url: 'https://adstransparency.google.com/',
      tags: ['Google', '竞品广告', '素材库'],
    },
    {
      id: 'googlemerchant',
      subcategory: 'ad_platform',
      title: ['Google Merchant Center', 'Google Merchant Center'],
      description: ['管理在 Google 展示的商品', 'Manage products shown on Google'],
      url: 'https://merchants.google.com/',
      tags: ['谷歌购物', '商品', 'feed', 'GMC'],
    },
    {
      id: 'tt',
      subcategory: 'ad_platform',
      title: ['巨量引擎', 'Ocean Engine'],
      description: ['查看抖音等平台的营销产品', 'Explore ads on Douyin and Toutiao'],
      url: 'https://www.oceanengine.com/',
      tags: ['字节跳动', '抖音投放'],
    },
    {
      id: 'chinaads',
      subcategory: 'ad_platform',
      title: ['腾讯广告', 'Tencent Ads'],
      description: ['查微信等腾讯渠道广告资源', 'Explore ads on WeChat and Tencent'],
      url: 'https://e.qq.com/',
      tags: ['腾讯营销', '微信广告'],
    },
  ],
  fulfillment: [
    {
      id: 'log',
      subcategory: 'tracking',
      title: ['17TRACK', '17TRACK'],
      description: ['跨境包裹一站查询', 'Track international parcels'],
      url: 'https://www.17track.net/zh-cn',
      tags: ['国际快递', '物流查询', '查快递'],
    },
    {
      id: 'kd',
      subcategory: 'tracking',
      title: ['快递100', 'Kuaidi100'],
      description: ['查国内快递轨迹和派送进度', 'Track domestic shipments in China'],
      url: 'https://www.kuaidi100.com/',
      tags: ['查快递', '物流查询'],
    },
    {
      id: 'sf',
      subcategory: 'tracking',
      title: ['顺丰运单查询', 'SF Express'],
      description: ['查询顺丰包裹运输进度', 'Track SF Express waybills'],
      url: 'https://www.sf-express.com/chn/sc/waybill/list',
      tags: ['顺丰速运', '快递', 'SF'],
    },
    {
      id: 'fourpx',
      subcategory: 'crossborder',
      title: ['递四方 4PX', '4PX Tracking'],
      description: ['批量查询跨境物流轨迹', 'Track multiple cross-border shipments'],
      url: 'https://track.4px.com/',
      tags: ['国际物流', '4PX'],
    },
    {
      id: 'cainiao',
      subcategory: 'crossborder',
      title: ['菜鸟国际物流', 'Cainiao Tracking'],
      description: ['查跨境包裹分段运输进度', 'Track cross-border parcel updates'],
      url: 'https://global.cainiao.com/',
      tags: ['菜鸟', '速卖通', '物流查询'],
    },
    {
      id: 'yun',
      subcategory: 'crossborder',
      title: ['云途物流', 'YunExpress'],
      description: ['查询跨境专线和包裹轨迹', 'Explore shipping lines and tracking'],
      url: 'https://www.yunexpress.com/',
      tags: ['云途', '国际物流', 'YunExpress'],
    },
  ],
  finance: [
    {
      id: 'amzcalc',
      subcategory: 'profit',
      title: ['亚马逊收入计算器', 'Amazon Revenue Calculator'],
      description: ['比较 FBA 与自配送费用', 'Compare FBA and own fulfillment'],
      url: 'https://sellercentral.amazon.com/revcalpublic?lang=en_US',
      tags: ['FBA', '利润计算', '成本', '费用计算器'],
    },
    {
      id: 'shopcalc',
      subcategory: 'profit',
      title: ['Shopify 利润计算器', 'Shopify Margin Calculator'],
      description: ['根据成本与加价率估算毛利', 'Estimate margin from cost and markup'],
      url: 'https://www.shopify.com/tools/profit-margin-calculator',
      tags: ['定价', '毛利率', '利润计算'],
    },
    {
      id: 'rate',
      subcategory: 'exchange',
      title: ['中国货币网', 'China Money'],
      description: ['查人民币对外币汇率中间价', 'Check central parity rates for CNY'],
      url: 'https://www.chinamoney.com.cn/chinese/bkccpr/',
      tags: ['外汇', '汇率查询'],
    },
    {
      id: 'xe',
      subcategory: 'exchange',
      title: ['Xe 汇率换算', 'Xe Currency Converter'],
      description: ['多币种换算与汇率对比', 'Convert between currencies'],
      url: 'https://www.xe.com/currencyconverter/',
      tags: ['汇率查询', '美元', '欧元'],
    },
  ],
  compliance: [
    {
      id: 'single',
      subcategory: 'customs',
      title: ['国际贸易单一窗口', 'China Single Window'],
      description: ['进入货物申报和通关服务', 'Access Chinese trade declarations'],
      url: 'https://www.singlewindow.cn/',
      tags: ['中国', '报关', '进出口'],
    },
    {
      id: 'cus',
      subcategory: 'customs',
      title: ['海关政务服务', 'China Customs'],
      description: ['查询海关办事指南和业务入口', 'Find customs procedures and services'],
      url: 'https://online.customs.gov.cn/',
      tags: ['中国海关', '通关', '进出口'],
    },
    {
      id: 'hts',
      subcategory: 'duty',
      title: ['美国关税税则', 'US Tariff Schedule'],
      description: ['按商品或 HTS 编码查询税目', 'Look up US tariff classifications'],
      url: 'https://hts.usitc.gov/',
      tags: ['美国关税', 'HS编码', 'HTS', '税率'],
    },
    {
      id: 'euacc',
      subcategory: 'duty',
      title: ['欧盟市场准入', 'EU Access2Markets'],
      description: ['按商品和贸易路线查进口要求', 'Check market access by product and route'],
      url: 'https://trade.ec.europa.eu/access-to-markets/en/home',
      tags: ['欧盟关税', 'HS编码', '税率'],
    },
    {
      id: 'vat',
      subcategory: 'duty',
      title: ['欧盟 VAT 验证', 'EU VAT Validation'],
      description: ['通过 VIES 核验增值税号', 'Check EU VAT numbers using VIES'],
      url: 'https://ec.europa.eu/taxation_customs/vies/#/vat-validation',
      tags: ['欧洲税号验证', 'VAT查询'],
    },
    {
      id: 'safety',
      subcategory: 'safety',
      title: ['欧盟 Safety Gate', 'EU Safety Gate'],
      description: ['查询非食品类商品安全通报', 'Check safety alerts for non-food goods'],
      url: 'https://ec.europa.eu/safety-gate-alerts/screen/webReport',
      tags: ['欧洲', '召回', '产品安全'],
    },
    {
      id: 'recall',
      subcategory: 'safety',
      title: ['美国 CPSC 召回', 'US CPSC Recalls'],
      description: ['查询消费品召回与安全警告', 'Check consumer recalls and warnings'],
      url: 'https://www.cpsc.gov/Recalls',
      tags: ['美国', '召回', '产品安全'],
    },
  ],
};

// Keep shared URLs in the existing catalogs and route them by seller task.
function buildSellerCatalog(source, english) {
  const groups = {};
  const local = (zh, en) => (english ? en : zh);
  const put = (category, item, subcategory = item.subcategory) => {
    (groups[category] ??= []).push({ ...item, subcategory });
  };
  for (const [group, cards] of Object.entries(sellerTools)) {
    for (const { id, title, description, tags, url, subcategory } of cards) {
      put(group, { id, title: local(...title), description: local(...description), tags, url, subcategory });
    }
  }
  const tasksByHost = {
    'trends.google.com': ['sourcing', 'trends'],
    'keepa.com': ['sourcing', 'trends'],
    'www.similarweb.com': ['sourcing', 'trends'],
    'www.price2spy.com': ['sourcing', 'trends'],
    'www.facebook.com': ['marketing', 'creative'],
    'adspy.com': ['marketing', 'creative'],
    'www.spyfu.com': ['marketing', 'creative'],
    'business.google.com': ['marketing', 'ad_platform'],
    'www.1688.com': ['sourcing', 'wholesale'],
    'www.alibaba.com': ['sourcing', 'wholesale'],
    'www.made-in-china.com': ['sourcing', 'wholesale'],
  };
  for (const [group, rows] of Object.entries(source)) {
    for (const item of rows) {
      if (!/^https?:\/\//i.test(item.url)) continue;
      const { subcategory: sub, url } = item;
      if (group === 'website' || group === 'ecommerce') {
        const { hostname, pathname } = new URL(url);
        const match = tasksByHost[hostname];
        if (match) {
          put(match[0], item, match[1]);
          continue;
        }
        if (sub === 'payment') {
          put('finance', item);
          continue;
        }
        if (sub === 'erp') {
          put('fulfillment', item);
          continue;
        }
        if (hostname === 'www.junglescout.com' && source.ecommerce_zone.some((a) => a.url === url)) continue;
        if (hostname.includes('amazon.') && /^\/(gp\/|analytics\/)/.test(pathname)) {
          put('sourcing', item, 'bestsellers');
          continue;
        }
        if (/^sellercentral[.-]/.test(hostname) && pathname === '/') {
          const title = english ? item.title : '亚马逊' + item.title.replace('站后台', '站');
          put('seller_hubs', { ...item, title }, 'amazon_hubs');
          continue;
        }
        if (
          /^(seller[.-]|sellercenter\.|partners\.|merchant\.|login\.aliexpress)/.test(hostname) ||
          pathname === '/sellercenter'
        ) {
          put('seller_hubs', item, 'global_hubs');
          continue;
        }
      }
      if (group === 'ecommerce_zone') {
        if (sub === 'ai_selection') {
          if (!groups.seller_hubs.some((a) => a.url === url)) put('sourcing', item, sub);
          continue;
        }
        if (sub === 'ad_assistant') {
          put('marketing', item, sub);
          continue;
        }
      }
      put(group, item);
    }
  }
  // Keep the original AI category links and surface relevant tools for product listings too.
  const listingTools = {
    'www.deepl.com': 'translation',
    'www.copy.ai': 'listing_writing',
    'www.doubao.com': 'listing_writing',
    'www.gaoding.art': 'product_photo',
    'jimeng.jianying.com': 'product_photo',
  };
  for (const group of ['ai_writing', 'ai_chat', 'ai_image', 'ai_design']) {
    for (const item of source[group]) {
      if (!/^https?:\/\//i.test(item.url)) continue;
      const sub = listingTools[new URL(item.url).hostname];
      if (sub) put('ecommerce_zone', item, sub);
    }
  }
  return groups;
}
