// Each language includes a heading, a short answer, a follow-up question and a worked example.
// Bracketed names link to catalog entries through the hosts in the same order.
export const topics = {
  overseas: {
    hosts: ['www.google.com','yandex.com','www.naver.com','www.yahoo.co.jp'],
    zh: ['海外搜索引擎与外贸获客', '用 [Google] 找海外进口商，查俄语市场用 [Yandex]，查韩国用 [NAVER]，查日本用 [Yahoo! JAPAN]。找到公司后，再用企业名录核对业务范围。',
      '怎样找到英国的咖啡器具经销商？', '在 Google 搜索设置中把地区设为英国，试搜 coffee equipment distributor site:.co.uk。去掉 site:.co.uk 再搜一次，补查使用 .com 的公司。打开官网核对代理品牌，再用 Companies House 查询公司注册状态。'],
    en: ['Overseas search engines and buyer research', 'Start with [Google] for importers. Try [Yandex] for Russian searches, [NAVER] for Korea and [Yahoo! JAPAN] for Japan. Check company profiles in local directories.',
      'How can I find coffee equipment distributors in the UK?', 'Set the Google search region to the UK. Try coffee equipment distributor site:.co.uk, then repeat without the domain filter to include .com sites. Check brands on the distributor’s site and registration status at Companies House.'],
  },
  seller_ai: {
    hosts: ['www.photoroom.com','chatgpt.com','kling.ai'],
    zh: ['电商 AI 工具大全', '用 [Photoroom] 处理实拍图背景，让 [ChatGPT] 根据规格整理卖点，再用[可灵 AI]制作商品演示短片。',
      '怎样让生成的主图和实物一致？','以透明包装袋为例，保留原图中的封口、透明度和比例，只替换背景。发布前核对包装数量、尺寸与材质，删除未经证实的功能描述。'],
    en: ['AI tools for product listings', 'Clean up a product photo with [Photoroom], draft benefits from verified specifications with [ChatGPT] and make a demo clip with [Kling AI].',
      'How do I keep a generated photo accurate?', 'For a clear packaging bag, preserve the original seal, transparency and proportions. Change only the background. Check pack size, measurements and materials before publishing.'],
  },
  browser_plugins: {
    hosts: [
      'https://www.codeready.cn/haoping-plugin.html',
      'https://www.codeready.cn/keyword-collector.html',
      'https://www.codeready.cn/redbrief',
      'https://www.codeready.cn/xcopy.html',
      'https://www.codeready.cn/yi-gen-xian.html',
      'https://www.codeready.cn/hunternote.html',
    ],
    zh: ['浏览器插件精选', '装在 Chrome 或 Edge 里就能直接用。需要批量处理 1688 评价可安装[好评插件]，做选品关键词挖掘可以用[下拉框关键词采集大师]，整理 Reddit 买家讨论用 [RedBrief]，采集 X 平台内容用 [x copy]，做前端和网页排版时用[一根线]，刚开始学网页采集可以先读[猎人笔记]。',
      '插件装上之后，怎么确认它真的在运行？', '先在扩展管理页确认插件已启用，再打开一个真实业务页面做一次最小验证。比如采集插件先在搜索框输一个词，看下拉建议是否被记录；评价插件先用单个订单试跑，确认文案不重复再批量处理。'],
    en: ['Browser extensions for sellers', 'Install them in Chrome or Edge and they run inside your browser. Use [Haoping] to handle 1688 reviews in batches, [Dropdown Keyword Collector] for product research, [RedBrief] to review Reddit discussions, [x copy] to collect X posts, [Page Ruler] for front-end layout, and read [Hunter Note] if you are new to web scraping.',
      'How do you confirm an extension actually works?', 'Check that it is enabled on the extensions page, then run one small test on a real page. For a scraper, type one keyword and confirm the suggestions are recorded. For the review tool, run a single order first and check that the wording varies before processing a batch.'],
  },
  seller_hubs: {
    hosts: ['sellercentral.amazon.com', 'myseller.taobao.com'],
    zh: ['电商平台商家后台入口', '按店铺所在的站点登录。管理美国站订单可从 [Amazon Seller Central] 进入，处理淘宝店铺订单可打开[千牛工作台]。',
      '同一个平台有多个入口，怎么选？', '先看订单所属的国家或地区，再对照店铺名称。例如美国站和日本站都有亚马逊卖家后台，核对站点后再导出订单，可以避免混用两个市场的库存数据。'],
    en: ['Marketplace seller logins', 'Choose the market that owns the order. Use [Amazon Seller Central] for the US store or [Qianniu] for a Taobao shop.',
      'Which login should I bookmark?', 'Match the country on a recent order to the store in the dashboard. For example, keep separate bookmarks for Amazon US and Japan and check the store name before exporting inventory.'],
  },
  sourcing: {
    hosts: ['keepa.com', 'www.1688.com', 'www.alibaba.com'],
    zh: ['跨境电商选品与货源工具', '用 [Keepa] 看亚马逊商品的历史价格，再到 [1688] 或 [Alibaba.com] 找同规格货源，比较起订量、打样费和交期。',
      '两家供应商的报价怎么比？', '以帆布袋为例，先统一尺寸、克重、印刷颜色和包装方式。让两家分别报 100 件和 500 件送到同一仓库的总价，注明是否包含打样和运费，再比较每件成本。'],
    en: ['Product research and sourcing tools', 'Check Amazon price history in [Keepa]. Compare matching products on [1688] and [Alibaba.com] by minimum order, sample cost and lead time.',
      'How do I compare two supplier quotes?', 'For a canvas tote, specify dimensions, fabric weight, print colors and packaging. Request totals for 100 and 500 units delivered to the same warehouse. Check whether freight and samples are included before comparing unit costs.'],
  },
  ip: {
    hosts: ['patents.google.com', 'tmsearch.uspto.gov'],
    zh: ['专利查询与商标检索入口', '按产品结构或技术关键词检索专利，可从 [Google Patents] 开始。查美国商标名称，可打开 [USPTO 商标检索]。下方按查询、申请和外观设计分组。',
      '怎样保存一次可复查的检索？', '分别记录数据库、检索日期、国家或地区、关键词和记录编号。例如查折叠水杯时，把“折叠杯”和“collapsible cup”的结果分开保存，并附上原始记录链接。'],
    en: ['Patent and trademark search tools', 'Start with [Google Patents] for product features or technical terms. Look up US brand names in [USPTO Trademark Search]. Browse filing and design resources separately below.',
      'How can I reproduce a search later?', 'Save the database, date, country, query, record number and source URL. For a folding cup, keep separate notes for “folding cup” and “collapsible cup” so a colleague can repeat each search.'],
  },
  website: {
    hosts: ['www.shopify.com', 'woocommerce.com'],
    zh: ['独立站建站与店铺装修工具', '想在托管平台上开店，可以试用 [Shopify] 的建店流程。已有 WordPress 网站，可以先评估 [WooCommerce] 与当前主题和插件的兼容性。',
      '选建站平台时，试用期应该测什么？', '用一款有颜色和尺码的商品走完上架、库存设置、运费配置和测试下单。对照手机端结账步骤，列出需要额外购买的插件，再比较维护工作量。'],
    en: ['Online store builders and plugins', 'Explore [Shopify] for a hosted storefront. If you already run WordPress, test [WooCommerce] with your current theme and plugins.',
      'What should I test before choosing a builder?', 'List a product with size and color variants. Set inventory and shipping rules, then place a test order on a phone. Record the extra plugins required and who will maintain them.'],
  },
  traffic: {
    hosts: ['www.screamingfrog.co.uk', 'peec.ai'],
    zh: ['独立站 SEO 与 GEO 工具', '检查网页能否被抓取，可用 [Screaming Frog] 查看状态码、标题和站内链接。跟踪品牌在生成式搜索回答中的出现情况，可用 [Peec AI] 记录一组固定问题。',
      '如何区分品牌被提及和页面被引用？', '固定问题、语言和地区，保存回答日期、平台和来源链接。回答写出品牌名，记一次提及。来源链接指向你的页面，再单独记一次引用。两项分开统计，便于发现哪些页面值得补充资料。'],
    en: ['SEO and GEO tools for online stores', 'Audit status codes, titles and internal links with [Screaming Frog]. Track a consistent set of questions in [Peec AI] to monitor brand mentions in generative search.',
      'How do I separate mentions from citations?', 'Keep the question, language and region fixed. Save the date, platform and source links. Count a mention when the answer names your brand and a citation when a source links to your site. Track the two counts separately.'],
  },
  ecommerce_zone: {
    hosts: ['www.photoroom.com', 'chatgpt.com', 'squoosh.app'],
    zh: ['AI 商品图与详情页文案工具', '用 [Photoroom] 处理实拍图背景，把已核实的规格交给 [ChatGPT] 整理成卖点，最后用 [Squoosh] 对比压缩前后的图片细节。',
      '怎么减少商品文案里的错误？', '把材质、尺寸、包装数量整理成表格，要求每条卖点注明对应字段。缺少的参数保留为空，发布前对照实物检查图案、配件和尺寸单位。'],
    en: ['AI product photos and listing copy', 'Edit the background in [Photoroom], turn verified specifications into draft bullets with [ChatGPT] and compare image compression settings in [Squoosh].',
      'How do I catch inaccurate product claims?', 'Make a table of materials, dimensions and pack quantities. Ask for a source field beside each bullet and leave missing values blank. Compare patterns, accessories and units with the physical product.'],
  },
  marketing: {
    hosts: ['adstransparency.google.com', 'library.tiktok.com', 'milled.com'],
    zh: ['广告素材库与营销日历', '用 [Google 广告透明度中心] 和 [TikTok 广告库] 查找品牌投放的素材，用 [Milled] 对照同一时期的促销邮件。',
      '怎样拆解一次节日促销？', '选一个品牌和一个市场，按预热、开售、返场整理样本。每条记录主图、优惠条件、行动按钮和落地页，区分能直接观察的内容和需要投放数据才能判断的效果。'],
    en: ['Ad libraries and marketing calendars', 'Find campaign creatives in the [Google Ads Transparency Center] and [TikTok Ad Library]. Compare them with promotional emails from the same period on [Milled].',
      'How can I review a seasonal campaign?', 'Pick one brand and market. Group samples by teaser, launch and final offer. Record the visual, offer terms, call to action and destination. Leave performance fields blank unless you have campaign data.'],
  },
  fulfillment: {
    hosts: ['www.17track.net', 'track.4px.com', 'www.dianxiaomi.com'],
    zh: ['跨境物流查询与订单管理工具', '查单个包裹可以从 [17TRACK] 开始，递四方包裹可到 [4PX] 核对轨迹。需要汇总多个店铺的订单时，可查看[店小秘]等 ERP 工具。',
      '物流轨迹停在转运环节，下一步查什么？', '记下最后一次扫描的地点、时间和时区。查看是否出现新的末端单号，再到末端承运商网站核对。向客服反馈时附上两个单号和最后一次扫描记录。'],
    en: ['Shipment tracking and order management', 'Look up a parcel on [17TRACK] or check a [4PX] shipment directly with the carrier. For orders across multiple stores, explore ERP tools such as [Dianxiaomi].',
      'What should I check after a carrier handoff?', 'Record the last scan location, time and time zone. Look for a new last-mile number and check it with the local carrier. Include both tracking numbers and the last scan when contacting support.'],
  },
  ai_chat: {
    hosts: ['chatgpt.com', 'claude.ai', 'gemini.google.com'],
    zh: ['AI 对话助手与办公工具', '用同一份商品资料测试 [ChatGPT]、[Claude] 和 [Gemini]，对照原文检查参数是否准确、格式是否符合上架要求。',
      '如何用同一条指令比较不同助手？', '可以这样问：“只根据下表写三条商品卖点，每条不超过 30 个字，标注引用的字段名。缺少的信息列在末尾。”记录每个助手漏掉的限制和需要人工修改的地方。'],
    en: ['AI chat assistants for sellers', 'Give [ChatGPT], [Claude] and [Gemini] the same product brief. Compare their answers with the original specifications and listing format.',
      'What prompt makes comparisons easier?', 'Try “Write three product bullets using only this table. Keep each under 15 words, cite the field you used and list missing details at the end.” Record missed constraints and the edits needed for each answer.'],
  },
  ai_image: {
    hosts: ['www.midjourney.com', 'firefly.adobe.com'],
    zh: ['AI 绘图与图片编辑工具', '构思商品海报时，可以用 [Midjourney] 探索构图，用 [Adobe Firefly] 尝试背景和局部修改。保留一张实拍图作为核对依据。',
      '怎么判断一张生成图能否用于商品展示？', '把生成图和实拍图并排放大，检查商标、接口、缝线和配件数量。再缩小到手机列表尺寸，确认主体仍清楚，文字和促销标签没有遮挡关键细节。'],
    en: ['AI image generators and editors', 'Sketch campaign compositions with [Midjourney] or try background and local edits in [Adobe Firefly]. Keep an original product photo for comparison.',
      'How do I review a generated product image?', 'Zoom in on the original and draft side by side. Check logos, ports, seams and accessory counts. Then preview at mobile thumbnail size to catch text or labels covering key features.'],
  },
  ai_video: {
    hosts: ['kling.ai', 'app.runwayml.com', 'www.capcut.com'],
    zh: ['AI 视频生成与剪辑工具', '把商品图做成动态镜头，可以试用[可灵 AI] 或 [Runway]。已有拍摄素材，需要剪辑和字幕时，可以从 [CapCut] 开始。',
      '怎么测试商品在视频中是否变形？', '先用同一张产品图生成一段缓慢推近的镜头，分别截取首帧、中间帧和尾帧。对照包装文字、瓶盖形状、颜色和比例，确认一致后再加入复杂运镜。'],
    en: ['AI video generators and editors', 'Turn a product still into a moving shot with [Kling AI] or [Runway]. For existing footage, try [CapCut] for editing and captions.',
      'How can I check for product distortion?', 'Use one photo to test a slow push-in. Compare the first, middle and final frames with the original. Check label text, cap shape, color and proportions before trying a more complex move.'],
  },
  ai_search: {
    hosts: ['www.perplexity.ai', 'consensus.app', 'elicit.com'],
    zh: ['AI 搜索与资料检索工具', '查公开网页并追溯来源，可以从 [Perplexity] 开始。要按研究问题找论文，可试用 [Consensus] 或 [Elicit]，再打开原文核对。',
      '引用一条市场数据前要核对什么？', '找到首次发布数据的报告，记录样本、地区、统计周期和计量单位。例如比较品类增长时，先确认双方说的是销售额还是订单量，以及同比还是环比。'],
    en: ['AI search engines and research tools', 'Start with [Perplexity] for web sources. For research papers, try [Consensus] or [Elicit] and check the original publication.',
      'What should I check before quoting a market figure?', 'Find the original report and record its sample, geography, period and units. For category growth, check whether both sources measured revenue or orders and used the same comparison period.'],
  },
};

Object.assign(topics,{
  finance: {
    hosts:['sellercentral.amazon.com','www.shopify.com'],
    zh:['卖家利润与平台费用工具','比较亚马逊配送方案时可用[亚马逊收入计算器]。独立站卖家可用 [Shopify 利润计算器] 试算定价，再核对实际订单费用。','同一商品为什么不同渠道利润不同？','以一笔订单为单位，分别记下实收、采购、配送、平台费与获客成本。比较两种渠道时统一币种，并单独记录退款产生的损失。'],
    en:['Seller margins and marketplace fees','Compare fulfillment options with the [Amazon Revenue Calculator]. Try a price in the [Shopify margin calculator] and reconcile estimates with order fees.','Why do margins vary by channel?','For each order, record revenue, product cost, shipping, fees and acquisition cost. Use one currency across stores and track refund losses separately.'],
  },
  media: {
    hosts:['www.chanmama.com','www.kalodata.com'],
    zh:['抖音与 TikTok 选品数据工具','在[蝉妈妈]查找抖音商品和达人，在 [Kalodata] 查看 TikTok 电商内容。比较时先固定市场、品类和日期。','爆款视频能代表商品的长期需求吗？','先按周整理同款商品的视频数量、发布账号和互动，再看增长是否集中在单一账号。把平台估算值与自己的实际订单分列记录。'],
    en:['TikTok and Douyin product research','Use [Chanmama] for Douyin products and creators and [Kalodata] for TikTok commerce. Keep the market, category and time window consistent.','Does a viral clip imply lasting demand?','Group posts for a product by week and account. Check whether one creator explains the spike. Keep platform estimates separate from actual store orders.'],
  },
  ai_writing: {
    hosts:['chatgpt.com','www.grammarly.com'],
    zh:['AI 商品文案与英文润色工具','用 [ChatGPT] 从商品参数表起草标题和五点描述，再用 [Grammarly] 检查英文语法。发布前逐项检查尺寸和数量。','一款多规格商品如何避免写串？','每次只输入一个 SKU，并要求输出标题、规格、适用场景和待确认字段。用两款容量不同的杯子测试，确认标题与详情中容量一致。'],
    en:['AI listing copy and editing tools','Use [ChatGPT] to draft listing bullets from specifications, then review English grammar in [Grammarly]. Verify dimensions and quantities before publishing.','How can I avoid mixing variants?', 'Provide one SKU per draft. Ask for a title, specifications, use cases and missing details. Test two mug sizes and compare capacity in each title and description.'],
  },
  translate: {
    hosts:['immersivetranslate.com','translate.google.com'],
    zh:['跨境商品翻译与本地化工具','用[沉浸式翻译]对照阅读外语网页，用 [Google 翻译] 初译短句。品牌名、型号和单位应单独校对。','多语言商品页如何保持规格一致？','将型号、容量、包装数量整理为锁定字段。例如把“每盒 6 包，每包 10 片”拆成两个字段，逐一核对译文中的数量关系。'],
    en:['Product translation and localization tools','Read pages side by side with [Immersive Translate] and draft short translations in [Google Translate]. Verify brands, units and models manually.','How do I keep quantities consistent?', 'Lock model codes, capacities and pack sizes. Split “6 packs per box, 10 sheets per pack” into two fields and check each relationship after translation.'],
  },
  customer: {
    hosts:['kf.weixin.qq.com','whatsappbusiness.com'],
    zh:['电商客服与复购工具','用[微信客服]承接微信渠道的售前咨询，使用 [WhatsApp Business] 处理海外客户消息。按咨询类型整理常用答复。','如何判断哪些问题值得写进详情页？','把一周咨询按尺码、配送和退换货分组。若买家反复询问包装内有几件，可在规格旁明确标注数量，再比较更新前后每百笔订单的同类问题数。'],
    en:['E-commerce support and retention tools','Use [WeChat Customer Service] for WeChat inquiries or [WhatsApp Business] for customer messages. Group reusable replies by question type.','Which questions belong on product pages?', 'Group a week of inquiries by sizing, shipping and returns. If buyers often ask about pack count, add it beside the specifications and compare inquiries per 100 orders.'],
  },
});
