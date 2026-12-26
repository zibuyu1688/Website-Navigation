// Label, summary, official URL, scenario, three steps, FAQ.
export const profiles = {
  linkfox: [
    'LinkFox 电商 AI 作图',
    'LinkFox AI product photography',
    '用同一张产品白底图制作多组场景图，检查实物细节是否保留。',
    'Turn a product photo into lifestyle images while checking fidelity.',
    'https://www.linkfox.ai/',
    [
      '为牛皮纸袋做两版场景图。保留袋口、提绳、纸张纹理和原有印刷，只把背景分别换成咖啡店和礼品柜台。',
      'Place one kraft bag in a café and a gift shop. Preserve the opening, handles, texture and print.',
    ],
    [
      '准备有使用权的正面图，拉开提绳与背景的色差，避免细绳被误删。',
      'Use a licensed front view with enough contrast to separate the handles.',
    ],
    [
      '在商品场景功能中上传图片，描述背景、光向和构图。第一次只改变背景。',
      'Upload the product in the scene tool. Specify lighting and framing, changing only the background first.',
    ],
    [
      '逐一对照原图的商标、挂绳数量和袋底折痕。按发布平台要求裁切。',
      'Compare branding, handle count and folds against the source before cropping.',
    ],
    ['生成图把提绳颜色改了怎么办？', 'What if the handle color changes?'],
    [
      '保留原商品图层，只使用生成背景。导出后放大检查提绳边缘和漏白。',
      'Overlay the original cutout on the new background. Zoom in to check the edges for halos.',
    ],
  ],
  pagepilot: [
    'PagePilot AI 商品页制作',
    'PagePilot AI for Shopify',
    '从商品资料出发，搭建并检查 Shopify 商品详情页。',
    'Build and review a Shopify product page using PagePilot AI.',
    'https://pagepilot.ai/',
    [
      '以 50 只装的透明热缩袋为例，首屏交代套装数量，规格区列出平铺宽度和长度，问答区说明如何测量遥控器。',
      'For a pack of 50 shrink bags, show the count first, list flat dimensions and explain how to measure the remote.',
    ],
    [
      '整理自有产品链接、图片和规格表，选定目标语言。',
      'Prepare your product URL, photos and size chart. Choose the target language.',
    ],
    [
      '生成初稿，按使用场景、尺寸选择、操作步骤排序。删除无法证明的承诺。',
      'Generate a draft. Arrange use cases, sizing and instructions, removing unsupported claims.',
    ],
    [
      '导入 Shopify 后先预览，逐个切换规格，核对价格、库存和购物车。',
      'Preview the Shopify import. Check each variant, price, stock and cart behavior.',
    ],
    ['如何减少买错尺寸的订单？', 'How can I reduce sizing errors?'],
    [
      '把尺寸示意图放在规格选择器附近，英寸与厘米并列。不要用包装外尺寸代替袋子可用尺寸。',
      'Show inches and centimeters next to the selector. Use usable bag dimensions, not carton size.',
    ],
  ],
  sorftime: [
    'Sorftime 亚马逊选品',
    'Sorftime Amazon product research',
    '结合价格带、评价分布和季节性判断新品进入机会。',
    'Compare price bands, review distribution and seasonal demand on Amazon.',
    'https://www.sorftime.com/',
    [
      '调查美国站礼品纸袋。把 12 只装和 50 只装分组，先换算每只售价，再比较同尺寸产品。',
      'Research gift bags in the US. Separate 12 and 50 packs, then compare unit prices for matching sizes.',
    ],
    [
      '选择美国站和相应细分类目，排除礼盒和塑料袋。',
      'Choose the US marketplace and narrow category. Exclude boxes and plastic bags.',
    ],
    [
      '按价格带记录头部商品与新上架商品的评价数量，查看旺季前后的趋势。',
      'Compare review counts for leaders and recent launches in each band. Check seasonal trends.',
    ],
    [
      '选三个可比商品，把采购价、头程和广告预算代入利润计算器。',
      'Model sourcing, freight and ads for three comparable listings in the profit calculator.',
    ],
    ['销量估算能直接用来备货吗？', 'Can I order inventory from estimates alone?'],
    [
      '先用小批量测试转化和退货情况，再根据实际日销量和补货周期确定采购量。',
      'Test conversion and returns on a small batch. Reorder using actual daily sales and lead time.',
    ],
  ],
  lingxing: [
    '领星 ERP 库存管理',
    'Lingxing ERP inventory planning',
    '用可售库存和补货周期安排多店铺补货。',
    'Plan replenishment using available stock and lead time.',
    'https://www.lingxing.com/',
    [
      '日销 20 件，可售 300 件，库存可覆盖 15 天。若补货要 20 天，应检查缺货风险。',
      '300 sellable units at 20 per day cover 15 days. A 20-day lead time leaves a gap.',
    ],
    ['按店铺和仓库筛选同一 SKU。', 'Filter the same SKU by store and warehouse.'],
    ['区分可售、在途和预留库存。', 'Separate available, reserved and inbound units.'],
    ['比较预计售罄日和到货日，再安排补货。', 'Compare projected sellout and arrival dates.'],
    ['在途库存如何处理？', 'How should inbound stock be counted?'],
    [
      '只计入预计能在缺货前上架的批次。',
      'Include only batches expected to be sellable before stock runs out.',
    ],
  ],
  canva: [
    'Canva 品牌标志设计',
    'Canva logo design',
    '为包装与店铺头像准备不同尺寸的标志。',
    'Prepare a logo for packaging and storefront avatars.',
    'https://www.canva.com/',
    [
      '同一款标志分别用于方形头像和单色纸袋印刷。',
      'Adapt one mark for square avatars and single-color packaging.',
    ],
    ['先用品牌名和单色图形确定主标。', 'Start with a wordmark and one graphic.'],
    ['复制设计并裁成方形，在小尺寸检查辨识度。', 'Duplicate and crop to square, testing at small sizes.'],
    ['按印厂要求导出，核对线宽和留白。', 'Export to printer specifications. Check margins and stroke width.'],
    ['印刷前要检查什么？', 'What should I check before printing?'],
    [
      '确认字体与图形授权，索取实物打样并检查细线。',
      'Check licensing and request a physical proof to inspect fine lines.',
    ],
  ],
  pixian: [
    'Pixian AI 商品抠图',
    'Pixian AI background removal',
    '提取商品主体并检查复杂边缘。',
    'Remove backgrounds and inspect fine product edges.',
    'https://pixian.ai/',
    [
      '为蓝绳抽绳袋更换白色背景，同时保留每一段细绳。',
      'Isolate a drawstring bag on white without losing the blue cord.',
    ],
    ['上传对焦清楚、商品完整的图片。', 'Upload a sharp, uncropped photo.'],
    ['放大检查绳孔和半透明区域。', 'Inspect holes and translucent areas at full zoom.'],
    [
      '下载透明图后叠加深浅两种底色做对照。',
      'Test the transparent export against dark and light backgrounds.',
    ],
    ['透明膜适合自动抠图吗？', 'Does it work for clear film?'],
    [
      '透明材料容易丢失边缘。先测试一张，必要时改用实拍白底图。',
      'Clear edges can disappear. Try one sample or shoot directly on white.',
    ],
  ],
};
