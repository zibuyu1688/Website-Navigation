# AI365 导航清理记录（2026-12-11）

检查从美国俄亥俄的网络发出，不在中国大陆。站点只有在产品本身打不开时才删除：域名停放或在售、产品页 404、明确关闭，或跳到无关网站。机器人验证（403 / challenge）、美国 IP 被电商反爬拦截、以及从美国访问时的地区跳转，都保留。

中文页读 `js/sites-data.js`，英文页读 `js/sites-data-en.js`。AI搜索原来没有数据：`scripts.js` 读取全局 `aiSearchData`，当前两个数据文件都没有定义它，所以这个栏目是空的。本次按页面上的五个子类补回。

英文页的 AI 图像子类按钮和中文页不是同一套 id。已有英文卡片保持原来的英文子类，新增图像卡片映射到英文按钮（general_image、portrait、photo_enhancement、brand_design）。英文页原先没有「电商专供」区块，这次补上与中文页相同的栏目。英文页 AI 设计里混进的域名注册局和域名工具，已移到建站工具的「域名注册」，中文页同步收录。

没有抓到可用的第三方流量排名，排序依据是该栏目里可识别的主流产品，以及这次实际打开的官方地址。GitHub 开源精选仍按页内注明的 Skills.sh 2026-11-21 安装量顺序，这次没有拿到更新的安装量。Craft 20 款是成套目录，发布页返回 HTTP 200，顺序不动。


## 视频下载

### 删除：打不开

无。

### 删除：不流行或已不是原产品

无。

### 新增

无。

### 现有顺序

### （无子类）
1. YouTube 下载器 · yt-dlp — https://github.com/yt-dlp/yt-dlp
2. 哔哩哔哩下载器 · BBDown — https://github.com/nilaoda/BBDown
3. 抖音 / TikTok 下载器 — https://github.com/JoeanAmier/TikTokDownloader
4. 下载狗 — https://www.xiazaitool.com/
5. 微信视频号下载器 — https://ltaoo.github.io/wx_channels_download/
6. X / Twitter 视频下载器 — https://x-twitter-downloader.com/zh-CN

## GitHub 开源精选

### 删除：打不开

无。

### 删除：不流行或已不是原产品

无。

### 新增

无。

### 现有顺序

### github_skills/workflow
1. find-skills — https://github.com/vercel-labs/skills/tree/main/skills/find-skills

### github_skills/automation
2. agent-browser — https://github.com/vercel-labs/agent-browser

### github_skills/design
3. hyperframes — https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes

### github_skills/workflow
4. grill-me — https://github.com/mattpocock/skills

### github_skills/design
5. design-mobile-apps — https://github.com/designed-by-ai/skills/tree/main/skills/design-mobile-apps
6. frontend-design — https://github.com/anthropics/skills/tree/main/skills/frontend-design

### github_skills/development
7. vercel-react-best-practices — https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices

### github_skills/research
8. paper-context-resolver — https://github.com/lllllllama/RigorPilot-Skills/tree/main/skills/paper-context-resolver

### github_skills/office
9. lark-doc — https://github.com/larksuite/cli/tree/main/skills/lark-doc

### github_skills/development
10. supabase-postgres-best-practices — https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices
11. systematic-debugging — https://github.com/obra/superpowers/tree/main/skills/systematic-debugging

### github_skills/writing
12. copywriting — https://github.com/coreyhaines31/marketingskills/tree/main/skills/copywriting
13. seo-audit — https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit

### github_skills/office
14. pdf — https://github.com/anthropics/skills/tree/main/skills/pdf

### github_skills/automation
15. webapp-testing — https://github.com/anthropics/skills/tree/main/skills/webapp-testing

### github_skills/office
16. xlsx — https://github.com/anthropics/skills/tree/main/skills/xlsx

### github_skills/writing
17. content-strategy — https://github.com/coreyhaines31/marketingskills/tree/main/skills/content-strategy

### github_skills/research
18. last30days — https://github.com/mvanhorn/last30days-skill

### github_skills/writing
19. stop-slop — https://github.com/hardikpandya/stop-slop
20. dbskill — https://github.com/dontbesilent2025/dbskill

### github_skills/research
21. content-research-writer — https://github.com/ComposioHQ/awesome-claude-skills/tree/master/content-research-writer
22. NotebookLM Skill — https://github.com/PleasePrompto/notebooklm-skill
23. khazix-skills — https://github.com/KKKKhazix/khazix-skills

### github_skills/design
24. Punk-Skill — https://github.com/adrianpunk/Punk-Posters
25. guizang-social-card-skill — https://github.com/op7418/guizang-social-card-skill
26. baoyu-skills — https://github.com/JimLiu/baoyu-skills
27. ian-xiaohei-illustrations — https://github.com/helloianneo/ian-xiaohei-illustrations
28. html-anything — https://github.com/nexu-io/openmotion/tree/legacy

### github_skills/workflow
29. anthropics/skills — https://github.com/anthropics/skills
30. openai/plugins — https://github.com/openai/plugins

### github_examples
31. openai/openai-cookbook — https://github.com/openai/openai-cookbook
32. microsoft/generative-ai-for-beginners — https://github.com/microsoft/generative-ai-for-beginners

## 电商平台

### 删除：打不开

无。

### 删除：不流行或已不是原产品

无。

### 新增

- 德国站前台 — https://www.amazon.de/

- 日本站前台 — https://www.amazon.co.jp/

- 西班牙站前台 — https://www.amazon.es/

- 加拿大站前台 — https://www.amazon.ca/

- 墨西哥站前台 — https://www.amazon.com.mx/

- 速卖通 — https://www.aliexpress.com/

- Shopee 跨境卖家中心 — https://seller.shopee.cn/

- Shopee 新加坡 — https://shopee.sg/

- Shopee 马来西亚 — https://shopee.com.my/

- Shopee 印尼 — https://shopee.co.id/

- Shopee 泰国 — https://shopee.co.th/

- Shopee 菲律宾 — https://shopee.ph/

- Shopee 越南 — https://shopee.vn/

- Shopee 巴西 — https://shopee.com.br/

- Lazada 越南站 — https://www.lazada.vn/

- eBay — https://www.ebay.com/

- eBay 英国站 — https://www.ebay.co.uk/

- eBay 卖家中心 — https://www.ebay.com/sellercenter

- Temu 卖家中心 — https://seller.temu.com/

- Walmart Marketplace — https://marketplace.walmart.com/

- Etsy — https://www.etsy.com/

- Etsy 卖家入驻 — https://www.etsy.com/sell

- Mercado Libre 跨境卖家 — https://global-selling.mercadolibre.com/

- WordPress — https://wordpress.org/

- Webflow — https://webflow.com/

- Wix — https://www.wix.com/

### 现有顺序

### amazon
1. 美国前台 — https://www.amazon.com/
2. 美国站后台 — https://sellercentral.amazon.com/
3. 美亚销售榜 — https://www.amazon.com/gp/bestsellers
4. 英国站前台 — https://www.amazon.co.uk/
5. 德国站前台 — https://www.amazon.de/
6. 日本站前台 — https://www.amazon.co.jp/
7. 西班牙站前台 — https://www.amazon.es/
8. 加拿大站前台 — https://www.amazon.ca/
9. 墨西哥站前台 — https://www.amazon.com.mx/
10. 英国站后台 — https://sellercentral.amazon.co.uk/
11. 德国站后台 — https://sellercentral.amazon.de/
12. 日本站后台 — https://sellercentral-japan.amazon.com/

### shopify
13. Shopify — https://www.shopify.com/

### other
14. WooCommerce — https://woocommerce.com/
15. WordPress — https://wordpress.org/
16. Webflow — https://webflow.com/
17. Wix — https://www.wix.com/
18. BigCommerce — https://www.bigcommerce.com/

### aliexpress
19. 速卖通 — https://www.aliexpress.com/
20. 速卖通卖家平台 — https://seller.aliexpress.com/

### other
21. 1688 — https://www.1688.com/
22. Alibaba.com — https://www.alibaba.com/

### shopee
23. Shopee 跨境卖家中心 — https://seller.shopee.cn/
24. Shopee 新加坡 — https://shopee.sg/
25. Shopee 马来西亚 — https://shopee.com.my/
26. Shopee 印尼 — https://shopee.co.id/
27. Shopee 泰国 — https://shopee.co.th/
28. Shopee 菲律宾 — https://shopee.ph/
29. Shopee 越南 — https://shopee.vn/
30. Shopee 巴西 — https://shopee.com.br/

### lazada
31. 新加坡站 — https://www.lazada.sg
32. 马来西亚站 — https://www.lazada.com.my
33. 印尼站 — https://www.lazada.co.id
34. 泰国站 — https://www.lazada.co.th
35. 菲律宾站 — https://www.lazada.com.ph
36. Lazada 越南站 — https://www.lazada.vn/

### ebay
37. eBay 卖家中心 — https://www.ebay.com/sellercenter
38. eBay — https://www.ebay.com/
39. eBay 英国站 — https://www.ebay.co.uk/

### tiktok-shop
40. TikTok Shop — https://seller-us.tiktok.com/

### temu
41. Temu — https://www.temu.com/
42. Temu 卖家中心 — https://seller.temu.com/

### other
43. Walmart Marketplace — https://marketplace.walmart.com/
44. Walmart — https://www.walmart.com/
45. Etsy — https://www.etsy.com/
46. Etsy 卖家入驻 — https://www.etsy.com/sell

### mercado-libre
47. Mercado Libre — https://www.mercadolibre.com/
48. Mercado Libre 跨境卖家 — https://global-selling.mercadolibre.com/

### other
49. SHEIN — https://www.shein.com/
50. 淘宝 — https://www.taobao.com/
51. 天猫 — https://www.tmall.com/
52. 京东 — https://www.jd.com/

### amazon
53. Amazon Brand Analytics — https://sellercentral.amazon.com/analytics/dashboard/
54. 亚马逊卖家论坛 — https://sellercentral.amazon.com/seller-forums
55. 法国站前台 — https://www.amazon.fr/
56. 法国站后台 — https://sellercentral.amazon.fr/
57. 意大利站前台 — https://www.amazon.it/
58. 意大利站后台 — https://sellercentral.amazon.it/
59. 加拿大站后台 — https://sellercentral.amazon.ca/
60. 澳洲前台 — https://www.amazon.com.au/
61. 澳洲站后台 — https://sellercentral.amazon.com.au/
62. 西班牙站后台 — https://sellercentral.amazon.es/
63. 墨西哥站后台 — https://sellercentral.amazon.com.mx/
64. 美亚新品榜 — https://www.amazon.com/gp/new-releases
65. 美亚飙升榜 — https://www.amazon.com/gp/movers-and-shakers
66. 英国排行榜 — https://www.amazon.co.uk/gp/bestsellers
67. 法国排行榜 — https://www.amazon.fr/gp/bestsellers
68. 日本排行榜 — https://www.amazon.co.jp/gp/bestsellers
69. 德国排行榜 — https://www.amazon.de/gp/bestsellers
70. 意大利排行榜 — https://www.amazon.it/gp/bestsellers
71. 澳洲排行榜 — https://www.amazon.com.au/gp/bestsellers
72. 加拿大排行榜 — https://www.amazon.ca/gp/bestsellers

### aliexpress
73. 速卖通卖家登录后台 — https://login.aliexpress.com/user/seller/login

### lazada
74. 马来西亚站卖家中心 — https://sellercenter.lazada.com.my
75. 新加坡站卖家中心 — https://sellercenter.lazada.sg
76. 越南站卖家中心 — https://sellercenter.lazada.vn
77. 印尼站卖家中心 — https://sellercenter.lazada.co.id
78. 泰国站卖家中心 — https://sellercenter.lazada.co.th
79. 菲律宾站卖家中心 — https://sellercenter.lazada.com.ph

### other
80. Wish商户平台 — https://merchant.wish.com/
81. Wayfair Partner Home — https://partners.wayfair.com/
82. 唯品会 — https://www.vip.com/
83. Made-in-China — https://www.made-in-china.com/

## 社交平台

### 删除：打不开

无。

### 删除：不流行或已不是原产品

无。

### 新增

- LinkedIn — https://www.linkedin.com/

- Discord — https://discord.com/

- Threads — https://www.threads.com/

- LINE — https://line.me/en/

- 哔哩哔哩 — https://www.bilibili.com/

- 知乎 — https://www.zhihu.com/

### 地址更正（产品还在，旧地址不对）

- Twitter/X: https://twitter.com/ → https://x.com/

### 现有顺序

### social-global
1. YouTube — https://www.youtube.com/
2. Instagram — https://www.instagram.com/
3. TikTok — https://www.tiktok.com/
4. Facebook — https://www.facebook.com/
5. Twitter/X — https://x.com/
6. WhatsApp — https://www.whatsapp.com/
7. LinkedIn — https://www.linkedin.com/
8. Discord — https://discord.com/
9. Telegram — https://telegram.org/
10. Pinterest — https://www.pinterest.com/
11. Reddit — https://www.reddit.com/
12. Threads — https://www.threads.com/
13. LINE — https://line.me/en/
14. Snapchat — https://www.snapchat.com/

### social-china
15. 微信 — https://weixin.qq.com/
16. 抖音 — https://www.douyin.com/
17. 小红书 — https://www.xiaohongshu.com/
18. 微信视频号 — https://channels.weixin.qq.com/
19. 微信公众号 — https://mp.weixin.qq.com/
20. 微博 — https://weibo.com/
21. 哔哩哔哩 — https://www.bilibili.com/
22. 知乎 — https://www.zhihu.com/
23. 快手 — https://www.kuaishou.com/
24. QQ — https://im.qq.com/

## 建站工具

### 删除：打不开

无。

### 删除：不流行或已不是原产品

无。

### 应所有者要求删除

- **CNNIC** http://www.cnnic.cn/
- **EURid** https://eurid.eu/
- **Verisign** https://www.verisign.com/

这三条原先作为域名注册局加进「建站工具 / 域名注册」。2026-12-12 所有者要求在合并前去掉，只删这三条。INRegistry、JPRS、Public Interest Registry、Identity Digital（Afilias）、Identity Digital（Donuts）以及其他域名工具都保留，其余卡片顺序不变。

建站工具这一栏的新增条目因此从 25 条减为 22 条。全站数据文件里的新增条目从 98 条减为 95 条（AI搜索的 25 条另计，没有改动）。

### 新增

- PayPal — https://www.paypal.com/

- 万里汇 WorldFirst — https://www.worldfirst.com.cn/

- Namecheap — https://www.namecheap.com/

- Dynadot — https://www.dynadot.com/

- NameSilo — https://www.namesilo.com/

- Spaceship — https://www.spaceship.com/

- Surfer — https://surfer.ai/

- 比特浏览器 — https://www.bitbrowser.cn/

- Hubstudio — https://www.hubstudio.cn/

- 菜鸟教程 — https://www.runoob.com/

- W3Schools — https://www.w3schools.com/

- Afternic — https://www.afternic.com/

- Who.is — https://who.is/

- ICANN Lookup — https://lookup.icann.org/

- Domainr — https://domainr.com/

- DomCop — https://www.domcop.com/

- Park.io — https://park.io/

- INRegistry — https://www.registry.in/

- JPRS — https://jprs.jp/en/

- Public Interest Registry — https://pir.org/

- Identity Digital（Afilias） — https://afilias.info/

- Identity Digital（Donuts） — https://donuts.domains/

### 地址更正（产品还在，旧地址不对）

- Wayback Machine: https://archive.org/web/ → https://web.archive.org/

- Hotjar: https://www.hotjar.com/ → https://contentsquare.com/hotjar/

- Squarespace Domains: https://www.squarespace.com/domains → https://domains.squarespace.com/

- Microsoft Dynamics 365: https://dynamics.microsoft.com/ → https://www.microsoft.com/en-us/dynamics-365/

- Ranktank: https://www.ranktank.org/ → https://ranktank.net/

- Dolphin{anty}: https://anty.dolphin.ru.com/ → https://dolphin-anty.com/

### 现有顺序

### analytics
1. Ahrefs — https://ahrefs.com/
2. SEMrush — https://www.semrush.com/
3. Google Analytics — https://analytics.google.com/

### backlink_submit
4. Google Search Console — https://search.google.com/search-console

### seo
5. Moz Pro — https://moz.com/products/pro
6. Surfer — https://surfer.ai/
7. Screaming Frog SEO Spider — https://www.screamingfrog.co.uk/seo-spider/

### keyword
8. Google Trends — https://trends.google.com/trends/?geo=US
9. Google Keyword Planner — https://ads.google.com/home/tools/keyword-planner/
10. Google Ads — https://business.google.com/en-all/google-ads/

### payment
11. PayPal — https://www.paypal.com/
12. Payoneer — https://www.payoneer.com/
13. 万里汇 WorldFirst — https://www.worldfirst.com.cn/
14. Airwallex — https://www.airwallex.com/
15. PingPong — https://www.pingpongx.com/
16. 连连支付 — https://www.lianlianpay.com/
17. Stripe — https://stripe.com/
18. Wise — https://wise.com/
19. XTransfer — https://www.xtransfer.com/

### browser
20. AdsPower — https://www.adspower.com/
21. 比特浏览器 — https://www.bitbrowser.cn/
22. Hubstudio — https://www.hubstudio.cn/
23. GoLogin — https://gologin.com/
24. Multilogin — https://multilogin.com/
25. Dolphin{anty} — https://dolphin-anty.com/

### network
26. Cloudflare — https://www.cloudflare.com/

### domain
27. Cloudflare Domains — https://www.cloudflare.com/products/registrar/
28. Namecheap — https://www.namecheap.com/
29. Porkbun — https://porkbun.com/
30. 阿里云（万网） — https://wanwang.aliyun.com/
31. GoDaddy — https://www.godaddy.com/
32. Dynadot — https://www.dynadot.com/
33. Spaceship — https://www.spaceship.com/
34. NameSilo — https://www.namesilo.com/

### erp
35. 店小秘 — https://www.dianxiaomi.com/
36. 领星 ERP — https://www.lingxing.com/
37. 马帮ERP — https://www.mabangerp.com/
38. 通途ERP — https://www.tongtool.com/

### server
39. Vercel — https://vercel.com/
40. AWS — https://aws.amazon.com/

### analytics
41. Hotjar — https://contentsquare.com/hotjar/
42. Microsoft Clarity — https://clarity.microsoft.com/
43. BuiltWith — https://builtwith.com/
44. Keepa — https://keepa.com/
45. Jungle Scout — https://www.junglescout.com/
46. Wappalyzer — https://www.wappalyzer.com/

### learning
47. 菜鸟教程 — https://www.runoob.com/
48. W3Schools — https://www.w3schools.com/

### seo
49. Moz Link Explorer — https://moz.com/link-explorer

### learning
50. W3School 中文网 — https://www.w3school.com.cn/

### content
51. Grammarly — https://www.grammarly.com/
52. Jasper AI — https://www.jasper.ai/
53. ChatGPT — https://chatgpt.com/

### analytics
54. Matomo Analytics — https://matomo.org/
55. Plausible Analytics — https://plausible.io/
56. SimilarWeb — https://www.similarweb.com/corp/
57. Meta Ads Library — https://www.facebook.com/ads/library/
58. AdSpy — https://adspy.com/
59. SpyFu — https://www.spyfu.com/
60. Koala Inspector — https://koala-apps.io/
61. Price2Spy — https://www.price2spy.com/
62. Octoparse — https://www.octoparse.com/
63. BuzzSumo — https://buzzsumo.com/
64. Wayback Machine — https://web.archive.org/

### domain
65. Squarespace Domains — https://domains.squarespace.com/
66. Name.com — https://www.name.com/
67. Hostinger — https://www.hostinger.com/
68. 腾讯云（DNSPod） — https://www.dnspod.cn/
69. 华为云 — https://www.huaweicloud.com/product/domain.html
70. 西部数码 — https://www.west.cn/
71. 新网 — https://www.xinnet.com/
72. 爱名网 — https://www.22.cn/
73. Gandi — https://www.gandi.net/
74. Hover — https://www.hover.com/
75. Sedo — https://sedo.com/
76. 金名网 — https://www.juming.com/

### server
77. Netlify — https://www.netlify.com/

### payment
78. 2Checkout — https://www.2checkout.com/
79. Adyen — https://www.adyen.com/
80. Checkout.com — https://www.checkout.com/
81. Paddle — https://www.paddle.com/
82. Amazon Pay — https://pay.amazon.com/
83. Shopify Payments — https://www.shopify.com/payments
84. Alipay Global — https://global.alipay.com/
85. Authorize.Net — https://www.authorize.net/

### erp
86. Odoo — https://www.odoo.com/
87. Microsoft Dynamics 365 — https://www.microsoft.com/en-us/dynamics-365/
88. 旺店通 — https://www.wangdian.cn/
89. 易仓ERP — https://www.eccang.com/
90. 船长 BI — https://www.captainbi.com/
91. ERPNext — https://frappe.io/erpnext
92. Zoho Inventory — https://www.zoho.com/inventory/
93. Brightpearl — https://www.brightpearl.com/

### seo
94. Ranktank — https://ranktank.net/

### keyword
95. KeywordTool.io — https://keywordtool.io/
96. Ubersuggest — https://neilpatel.com/ubersuggest/

### temp-mail
97. Guerrilla Mail — https://www.guerrillamail.com/
98. Mailinator — https://www.mailinator.com/
99. YOPmail — https://yopmail.com/
100. 24mail — http://24mail.chacuo.net/
101. 临时邮箱网 — https://linshiyouxiang.net/

### ip-proxy
102. Proxyscrape — https://proxyscrape.com/

### browser
103. Kameleo — https://kameleo.io/
104. Linken Sphere — https://linkensphere.com/
105. Ghost Browser — https://ghostbrowser.com/
106. Incogniton — https://incogniton.com/
107. VMLogin — https://vmlogin.com/

### learning
108. Coursera — https://www.coursera.org/

### backlink
109. Majestic — https://majestic.com/

### backlink_submit
110. 头条搜索站长平台 — https://zhanzhang.toutiao.com/
111. 百度搜索资源平台 — https://ziyuan.baidu.com/
112. Bing Webmaster Tools — https://www.bing.com/webmasters/

### domain
113. Afternic — https://www.afternic.com/
114. Who.is — https://who.is/
115. ICANN Lookup — https://lookup.icann.org/
116. Domainr — https://domainr.com/
117. DomCop — https://www.domcop.com/
118. Park.io — https://park.io/
119. INRegistry — https://www.registry.in/
120. JPRS — https://jprs.jp/en/
121. Public Interest Registry — https://pir.org/
122. Identity Digital（Afilias） — https://afilias.info/
123. Identity Digital（Donuts） — https://donuts.domains/

## AI写作工具

### 删除：打不开

无。

### 删除：不流行或已不是原产品

- **Rytr** https://rytr.me/
  - 原写作工具已换产品。现站标题是 “Rytr: AI Relationship Manager & Follow-Up Assistant”，不再是文案写作产品。

### 新增

- Claude — https://claude.ai/

### 现有顺序

### model_reasoning
1. ChatGPT — https://chatgpt.com/
2. Claude — https://claude.ai/
3. Gemini — https://gemini.google.com/
4. DeepSeek — https://chat.deepseek.com/

### vertical_specialized
5. Notion AI — https://www.notion.com/product/ai

### productivity_longform
6. Jasper.ai — https://www.jasper.ai/
7. Copy.ai Workflows — https://www.copy.ai/
8. Writesonic — https://writesonic.com/
9. DeepL — https://www.deepl.com/

### content_safety
10. DeepL Write — https://www.deepl.com/write
11. Originality.ai — https://originality.ai/

### productivity_longform
12. Otter.ai — https://otter.ai/
13. Descript — https://www.descript.com/

### content_safety
14. 有道翻译·AI写作 — https://ai.youdao.com/

### vertical_specialized
15. Lex.page — https://lex.page/
16. AI新媒体文章（夸克） — https://www.quark.cn/

## AI语言与对话

### 删除：打不开

- **J1 Assistant** https://j1.ai/
  - 域名在售。第二次用浏览器 UA 打开，标题为 “j1.ai for sale | Spaceship.com”。

### 删除：不流行或已不是原产品

无。

### 新增

- Claude — https://claude.ai/

- Grok — https://grok.com/

- 文心 — https://wenxin.baidu.com/

- 讯飞星火 — https://xinghuo.xfyun.cn/

- 智谱清言 — https://chatglm.cn/

- Microsoft Copilot — https://copilot.com/

- NotebookLM — https://notebook.google.com/

- Monica — https://monica.im/

- Manus — https://manus.im/

### 地址更正（产品还在，旧地址不对）

- 天工AI: https://tiangong.kunlun.com/ → https://www.tiangong.cn/

### 现有顺序

### general_assistant
1. ChatGPT — https://chatgpt.com/
2. Claude — https://claude.ai/
3. Gemini — https://gemini.google.com/
4. DeepSeek — https://www.deepseek.com/
5. 豆包 — https://www.doubao.com/
6. Kimi — https://kimi.com/
7. 通义千问 — https://www.qianwen.com/

### professional_ai
8. Qwen Chat — https://www.qianwen.com/

### general_assistant
9. 文心 — https://wenxin.baidu.com/
10. 腾讯元宝 — https://hunyuan.tencent.com/
11. 智谱清言 — https://chatglm.cn/
12. 讯飞星火 — https://xinghuo.xfyun.cn/
13. Grok — https://grok.com/
14. Microsoft Copilot — https://copilot.com/
15. MiniMax — https://www.minimax.cn/

### professional_ai
16. NotebookLM — https://notebook.google.com/
17. Perplexity AI — https://www.perplexity.ai/
18. Cursor — https://cursor.com/
19. Manus — https://manus.im/
20. Monica — https://monica.im/
21. GitHub Copilot — https://github.com/features/copilot

### general_assistant
22. 天工AI — https://www.tiangong.cn/

### role_play
23. 通义星尘 — https://tongyi.aliyun.com/xingchen

### multimodal_ai
24. 华为小艺 — https://xiaoyi.huawei.com/
25. Muse — https://ai.meta.com/
26. Stable Diffusion — https://stability.ai/
27. 天工图像 — https://tiangong.kunlun.com/image

### professional_ai
28. Tabnine — https://www.tabnine.com/
29. ChatPDF — https://www.chatpdf.com/
30. CodeGeeX — https://codegeex.cn/

### international_ai
31. Writesonic — https://writesonic.com/
32. Jasper — https://www.jasper.ai/

## AI视觉创作

### 删除：打不开

- **DreamStudio** https://dreamstudio.ai/
  - 跳到无关站点 brandstudio.com，标题为 Brand Studio。Stability 的产品页仍保留 stability.ai。

- **Dawn AI** https://dawn-ai.com/
  - NameSilo 停放页。页面正文含 “This domain is parked free of charge with NameSilo.com”。

### 删除：不流行或已不是原产品

- **PortraitAI** https://portraitai.com/
  - 小众头像生成器，页面能开，但在图像类里没有可观察到的主流使用。

- **TattooAI** https://tattooai.com/
  - 小众纹身图生成器，不是该分类的主流工具。

### 新增

- Midjourney — https://www.midjourney.com/

- FLUX — https://bfl.ai/

- Ideogram — https://ideogram.ai/

- Leonardo — https://leonardo.ai/

- LiblibAI — https://www.liblib.art/

- SeaArt — https://www.seaart.ai/

- Krea — https://krea.ai/

- fal — https://fal.ai/

- OpenArt — https://openart.ai/

- Magnific — https://www.magnific.com/

### 地址更正（产品还在，旧地址不对）

- Lensa AI: https://prisma-ai.com/lensa → https://lensa.app/

- PhotoAI: https://avatarai.me/ → https://photoai.com/

- Remove.bg（Canva）: https://www.remove.bg/ → https://www.canva.com/features/background-remover/

### 现有顺序

### painting_creation
1. Midjourney — https://www.midjourney.com/
2. FLUX — https://bfl.ai/
3. Ideogram — https://ideogram.ai/
4. 即梦AI — https://jimeng.jianying.com/ai-tool/home/
5. Firefly — https://firefly.adobe.com/
6. Leonardo — https://leonardo.ai/
7. LiblibAI — https://www.liblib.art/
8. SeaArt — https://www.seaart.ai/
9. Krea — https://krea.ai/

### commercial_design
10. Canva AI — https://www.canva.com/ai-image-generator/

### painting_creation
11. fal — https://fal.ai/
12. OpenArt — https://openart.ai/

### image_postprocess
13. Remove.bg（Canva） — https://www.canva.com/features/background-remover/
14. Magnific — https://www.magnific.com/
15. Topaz Photo AI — https://www.topazlabs.com/topaz-photo-ai

### portrait_custom
16. PhotoAI — https://photoai.com/

### painting_creation
17. NovelAI — https://novelai.net/
18. PixAI.art — https://pixai.art/

### image_postprocess
19. ClipDrop — https://clipdrop.co/

### painting_creation
20. Stable Diffusion — https://stability.ai/
21. Bing Image Creator — https://www.bing.com/images/create/ai-image-generator
22. Playground AI — https://playgroundai.com/

### portrait_custom
23. Lensa AI — https://lensa.app/
24. Generated Photos — https://generated.photos/
25. This Person Does Not Exist — https://thispersondoesnotexist.com/

### image_postprocess
26. Magic Studio — https://magicstudio.com/
27. Patterned AI — https://patterned.ai/
28. Wallpaper Engine — https://www.wallpaperengine.io/

### commercial_design
29. Brandmark.io — https://brandmark.io/
30. VanceAI — https://vanceai.com/

### image_postprocess
31. MyHeritage InColor — https://www.myheritage.com/incolor
32. GFP-GAN — https://github.com/TencentARC/GFPGAN
33. Remini — https://remini.ai/
34. Bigjpg — https://bigjpg.com/

### painting_creation
35. Waifu Labs — https://waifulabs.com/

### portrait_custom
36. Reface — https://reface.app/
37. Imgflip — https://imgflip.com/
38. ToonMe — https://toonme.com/

### image_postprocess
39. Picsart — https://picsart.com/
40. Fotor — https://www.fotor.com/

### commercial_design
41. Architechtures — https://architechtures.com/
42. InteriorAI — https://interiorai.com/
43. NVIDIA Canvas — https://www.nvidia.com/en-us/studio/canvas/

## 电商专供工具箱

### 删除：打不开

无。

### 删除：不流行或已不是原产品

无。

### 新增

- Helium 10 — https://www.helium10.com/

- Botika — https://botika.com/

- WeShop — https://www.weshop.ai/

- Amazon Ads — https://advertising.amazon.com/

- Perpetua — https://www.perpetua.io/

- Pacvue — https://www.pacvue.com/

### 地址更正（产品还在，旧地址不对）

- 即创: https://cc.oceanengine.com/ → https://aic.oceanengine.com/

### 现有顺序

### ai_selection
1. Helium 10 — https://www.helium10.com/
2. 卖家精灵 SellerSprite — https://www.sellersprite.com/cn/
3. Jungle Scout — https://www.junglescout.com/
4. Sorftime — https://www.sorftime.com/
5. Temu 卖家中心 — https://seller.temu.com/

### ai_model
6. Botika — https://botika.com/

### product_photo
7. Photoroom — https://www.photoroom.com/
8. WeShop — https://www.weshop.ai/
9. Flair.ai — https://flair.ai/
10. Pebblely — https://pebblely.com/
11. Mokker AI — https://mokker.ai/

### listing_writing
12. Helium 10 Listing Builder — https://www.helium10.com/tools/listing-builder/

### ad_assistant
13. Amazon Ads — https://advertising.amazon.com/
14. Perpetua — https://www.perpetua.io/
15. Pacvue — https://www.pacvue.com/
16. AdCreative.ai — https://www.adcreative.ai/
17. 即创 — https://aic.oceanengine.com/
18. Madgicx — https://madgicx.com/
19. Pencil — https://www.trypencil.com/

## AI视频生成

### 删除：打不开

- **Rephrase.ai** https://www.rephrase.ai/
  - 原数字人产品已关闭。域名跳到无关写作站 rephraseai.com，标题为 “Free AI Rephraser for Better Writing”。

- **Simulai** https://www.simulai.co/
  - 目录里的数字人产品已不在。现站是波兰语文案 “网站预览” 服务 simulai.co。

### 删除：不流行或已不是原产品

无。

### 新增

- 海螺 AI — https://hailuoai.com/

- Vidu — https://www.vidu.com/

- Vmake — https://www.vmake.ai/

### 现有顺序

### text_to_video
1. Kling AI — https://kling.ai/
2. Runway Gen-4.5 — https://app.runwayml.com/
3. 即梦AI — https://jimeng.jianying.com/ai-tool/home/
4. 海螺 AI — https://hailuoai.com/
5. Vidu — https://www.vidu.com/
6. Pika Labs — https://pika.art/

### video_editing
7. CapCut — https://www.capcut.com/

### digital_human
8. HeyGen — https://www.heygen.com/
9. Synthesia — https://www.synthesia.io/

### professional_video
10. Luma AI — https://lumalabs.ai/

### video_editing
11. Runway ML — https://runway.com/

### short_video
12. Vmake — https://www.vmake.ai/

### text_to_video
13. InVideo AI — https://invideo.io/
14. Lumen5 — https://lumen5.com/
15. Elai.io — https://elai.io/
16. DeepBrain AI — https://www.aistudios.com/

### image_to_video
17. Morph Studio — https://www.morphstudio.io/
18. Moonvalley — https://www.moonvalley.com/

### video_editing
19. Descript — https://www.descript.com/
20. HitPaw视频修复 — https://www.hitpaw.com/vikpea-video-enhancer.html
21. Topaz Video AI — https://www.topazlabs.com/topaz-video-ai
22. Vrew — https://vrew.ai/en/
23. Pictory — https://pictory.ai/
24. Fliki — https://fliki.ai/

### digital_human
25. D-ID — https://www.d-id.com/
26. DeepBrain AI Studios — https://www.aistudios.com/
27. Colossyan — https://www.colossyan.com/

### animation
28. Animaker — https://www.animaker.com/
29. Vyond — https://www.vyond.com/
30. Cascadeur — https://cascadeur.com/
31. Kaiber — https://kaiber.ai/
32. Steve AI — https://www.steve.ai/
33. Animated Drawings — https://sketch.metademolab.com/

### short_video
34. Canva Video — https://www.canva.com/video-editor/
35. InShot AI — https://inshot.com/
36. Vizard.ai — https://www.vizard.ai/
37. OpusClip — https://www.opus.pro/
38. Vimeo AI Tools — https://help.vimeo.com/hc/en-us/articles/22089057744657-About-Vimeo-AI

### speech_driven
39. Wav2Lip — https://github.com/Rudrabha/Wav2Lip
40. SadTalker — https://github.com/OpenTalker/SadTalker
41. Synclabs — https://sync.so/
42. Lipdub — https://www.lipdub.ai/

### professional_video
43. Lightricks — https://www.lightricks.com/

### opensource_tools
44. Stable Video Diffusion — https://github.com/Stability-AI/generative-models
45. Zeroscope — https://huggingface.co/cerspense/zeroscope_v2_576w
46. AnimateDiff — https://github.com/guoyww/AnimateDiff
47. ModelScope — https://modelscope.cn/models/damo/text-to-video-synthesis/summary

## AI音频与配音

### 删除：打不开

- **悦音配音** https://yuyin.baidu.com/
  - 不再打开悦音配音。跳转到百度 AI 开放平台语音识别文档 https://ai.baidu.com/tech/speech 。

- **听脑AI** https://www.tingnao.ai/
  - 域名在售。标题为 “tingnao.ai for sale | Spaceship.com”。

- **优化器AI** https://enhancer.ai/
  - 域名在售。标题为 “enhancer.ai for sale | Spaceship.com”。

### 删除：不流行或已不是原产品

无。

### 新增

- Udio — https://www.udio.com/

- Fish Audio — https://fish.audio/

### 现有顺序

### tts
1. ElevenLabs — https://elevenlabs.io/

### music_generation
2. Suno — https://suno.com/
3. Udio — https://www.udio.com/

### tts
4. Fish Audio — https://fish.audio/
5. Murf — https://www.murf.ai/

### speech_to_text
6. 讯飞听见 — https://www.iflyrec.com/
7. 通义听悟 — https://tingwu.aliyun.com/

### audio_editing
8. Adobe Podcast — https://podcast.adobe.com/
9. Krisp — https://krisp.ai/
10. LALAL.AI — https://www.lalal.ai/

### tts
11. Coqui TTS（Idiap） — https://github.com/idiap/coqui-ai-TTS
12. MockingBird — https://github.com/babysor/MockingBird
13. 刺鸟配音 — https://ttsmaker.cn/
14. IBM Watson文字转语音 — https://www.ibm.com/products/text-to-speech
15. FakeYou — https://fakeyou.com/

### music_generation
16. Soundraw — https://soundraw.io/
17. 网易天音 — https://tianyin.music.163.com/
18. Stable Audio — https://stability.ai/stable-audio

### speech_to_text
19. 简单听记 — https://tingji.baidu.com/embed/listennote
20. Deepgram — https://deepgram.com/

### voice_conversion
21. Uberduck — https://uberduck.ai/
22. Voicemod — https://www.voicemod.net/

### audio_editing
23. 音剪 — https://www.ximalaya.com/yinjian
24. Audacity — https://www.audacityteam.org/

### other_audio_tools
25. Wondercraft — https://www.wondercraft.ai/
26. 云知声 — https://www.unisound.com/
27. Meta Audiobox — https://audiobox.metademolab.com/

## AI设计工具

### 删除：打不开

- **LogoliveryAI** https://logolivery.ai/
  - 停放域名。页面标记为 parked domain，没有产品内容。

### 删除：不流行或已不是原产品

- **Appicons AI** https://appicons.ai/
  - 小众应用图标生成器，不是该分类的主流设计工具。

### 新增

- Looka — https://www.looka.com/

- Meshy — https://www.meshy.ai/

- Tripo — https://www.tripo3d.ai/

### 地址更正（产品还在，旧地址不对）

- Wegic: https://wegic.com/ → https://wegic.ai/

### 现有顺序

### ui_ux
1. Figma AI — https://www.figma.com/ai
2. 即时AI — https://js.design/ai

### commerce_design
3. 稿定AI — https://www.gaoding.art/creation
4. 美图设计室 — https://www.designkit.cn/

### ui_ux
5. MasterGo AI — https://mastergo.com/ai

### illustration
6. Recraft AI — https://www.recraft.ai/

### commerce_design
7. Looka — https://www.looka.com/

### special_tools
8. Framer AI — https://www.framer.com/ai

### model_design
9. Meshy — https://www.meshy.ai/
10. Tripo — https://www.tripo3d.ai/
11. Spline AI — https://spline.design/

### commerce_design
12. 美间AI — https://www.meijian.com/
13. Microsoft Designer — https://designer.microsoft.com/
14. 千图设计室AI海报 — https://www.58pic.com/ai/poster
15. Logoai — https://www.logoai.com/
16. Logo Diffusion — https://logodiffusion.com/

### ui_ux
17. Uizard — https://uizard.io/
18. Google Stitch — https://stitch.google.com/
19. 墨刀AI — https://modao.cc/ai
20. FigJam AI — https://www.figma.com/figjam/
21. Fabrie AI — https://www.fabrie.cn/

### illustration
22. Ilus AI — https://ilus.ai/
23. Pictographic — https://pictographic.ai/
24. Illustroke — https://illustroke.com/
25. illostrationAI — https://illostration.com/
26. Vectorizer.AI — https://vectorizer.ai/

### model_design
27. Realibox AI — https://www.realibox.com/
28. Luma AI — https://lumalabs.ai/
29. 酷家乐AI — https://www.kujiale.com/festatic/IntelligentDesign?from=webnav
30. 模袋云AI — https://www.modaiyun.com/
31. Collov AI — https://collov.com/
32. Vizcom — https://vizcom.com/

### assistant_tools
33. 笔魂AI — https://bishen.ink/
34. 笔格设计 — https://bigesj.com/
35. Eva Design System — https://colors.eva.design/
36. Khroma — https://www.khroma.co/
37. ColorMagic — https://colormagic.app/
38. 135 AI排版 — https://www.135editor.com/ai_editor
39. 千图网 — https://www.58pic.com/
40. 包图网AI素材库 — https://ibaotu.com/

### special_tools
41. Wegic — https://wegic.ai/

## AI编程与自动化

### 删除：打不开

- **豆包MarsCode** https://www.doubao.com/marscode
  - 复查后仍删除。该地址返回 HTTP 200，但页面标题、og:url 和说明都是豆包聊天应用本身（og:url 为 https://www.doubao.com），不是 MarsCode IDE。HTML 里 “marscode” 只出现在豆包前端模块名 `marscode-comp` 中，没有 MarsCode 产品界面。原编程产品已由 Trae 承接，目录里保留 Trae。

- **Plandex** https://www.plandex.dev/
  - 原编程代理不在了。现站标题是 “Plandex — Your AI marketing manager, by industry”。

### 删除：不流行或已不是原产品

- **MarsX** https://marsx.dev/
  - 站点自称为冷门 no-code / micro-app 工具，不是这一类里可识别的主流产品。

- **Sketch2Code** https://learn.microsoft.com/en-us/shows/ai-show/sketch2code
  - 微软 Learn 上的旧演示节目页，不是仍在提供的产品。

- **HeyCLI** https://www.heycli.com/
  - 只是一个很小的 Linux 命令助手，在 Cursor、Cline、Aider 这一类里没有可观察到的主流使用。

### 新增

- Claude Code — https://claude.com/product/claude-code

- Trae — https://www.trae.ai/

- Lovable — https://lovable.dev/

- Dify — https://dify.ai/

- 扣子 Coze — https://www.coze.com/

- Zapier — https://zapier.com/

### 现有顺序

### cloud_ide
1. Cursor — https://cursor.com/

### code_generation
2. GitHub Copilot — https://github.com/features/copilot
3. Claude Code — https://claude.com/product/claude-code
4. ChatGPT — https://chatgpt.com/

### cloud_ide
5. Trae — https://www.trae.ai/

### fullstack_dev
6. v0 — https://v0.app/
7. Bolt.new — https://bolt.new/
8. Lovable — https://lovable.dev/
9. Devin — https://devin.ai/

### cloud_ide
10. Replit Agent — https://replit.com/ai
11. Codex — https://chatgpt.com/codex

### code_generation
12. 通义灵码 — https://lingma.aliyun.com/lingma

### cloud_ide
13. Qoder — https://qoder.com/

### natural_language_dev
14. Cline — https://cline.bot/
15. Aider — https://aider.chat/

### automation_workflow
16. n8n — https://n8n.io/
17. Dify — https://dify.ai/
18. 扣子 Coze — https://www.coze.com/
19. Make — https://www.make.com/
20. Zapier — https://zapier.com/

### code_generation
21. Gemini — https://gemini.google.com/
22. Tabnine — https://www.tabnine.com/
23. Amazon Q Developer — https://aws.amazon.com/q/developer/
24. aiXcoder — https://www.aixcoder.com/

### fullstack_dev
25. CodeBuddy — https://www.codebuddy.com/

### design_to_code
26. Imgcook — https://www.imgcook.com/
27. Locofy — https://www.locofy.ai/

### code_review
28. CodeRabbit — https://coderabbit.ai/
29. Qodo — https://www.qodo.ai/
30. Codiga — https://www.codiga.io/

### automation_workflow
31. OpenClaw — https://openclaw.ai/

### low_code
32. Hocoos — https://www.hocoos.com/
33. Meoo — https://meoo.com/

### cloud_ide
34. Devin Desktop — https://devin.ai/desktop
35. Google AI Studio — https://aistudio.google.com/

## AI提示词

### 删除：打不开

- **PromptVine** https://promptvine.com
  - HTTP 202，跳到另一个品牌 https://moxby.com/ai-prompt-library/ 。

### 删除：不流行或已不是原产品

无。

### 新增

- Prompt Engineering Guide — https://www.promptingguide.ai/

### 地址更正（产品还在，旧地址不对）

- Lexica: https://github.com/search?q=Stable-Diffusion-Prompt-Book → https://lexica.art/

- Awesome ChatGPT Prompts: https://github.com/search?q=awesome-chatgpt-prompts → https://github.com/f/prompts.chat

- LangGPT: https://github.com/search?q=LangGPT → https://github.com/langgptai/LangGPT

### 现有顺序

### chinese_resources
1. AI Short（ChatGPT Shortcut） — https://www.aishort.top/

### chatgpt_prompts
2. AIPRM — https://aiprm.com

### prompt_platforms
3. PromptHero — https://prompthero.com

### sd_tools
4. Lexica — https://lexica.art/

### prompt_platforms
5. Prompt Engineering Guide — https://www.promptingguide.ai/

### chinese_resources
6. LangGPT — https://github.com/langgptai/LangGPT

### chatgpt_prompts
7. Awesome ChatGPT Prompts — https://github.com/f/prompts.chat

### prompt_platforms
8. PromptPerfect — https://promptperfect.jina.ai

### sd_tools
9. PublicPrompts — https://publicprompts.art

### visual_tools
10. Generrated — https://generrated.com/

### other_tools
11. Snack Prompt — https://snackprompt.com

## 资源导引

### 删除：打不开

- **Vellum AI Leaderboard** https://www.vellum.ai/llm-leaderboard
  - 不再是 Vellum 的榜。跳到 https://llmleaderboard.com/ ，页面不呈现 Vellum。

### 删除：不流行或已不是原产品

无。

### 新增

无。

### 现有顺序

### resource_model_community
1. Hugging Face — https://huggingface.co/
2. Civitai — https://civitai.com/
3. ModelScope 魔搭社区 — https://modelscope.cn/

### resource_product_research
4. Similarweb — https://www.similarweb.com/
5. Crunchbase — https://www.crunchbase.com/

### resource_model_community
6. OpenCompass 司南评测 — https://opencompass.org.cn/home

### resource_social_data
7. 千瓜数据 — https://www.qian-gua.com/
8. 飞瓜数据 — https://www.feigua.cn/
9. Apify — https://apify.com/store/categories/social-media
10. Bright Data — https://brightdata.com/products/web-scraper/social-media-scrape

### resource_model_community
11. Hugging Face Open LLM Leaderboard — https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard
12. Kaggle Benchmarks — https://www.kaggle.com/benchmarks
13. V2EX OpenAI 节点 — https://www.v2ex.com/go/openai
14. Reddit AI Subreddits — https://www.reddit.com/r/LocalLLaMA/
15. Discord AI Communities — https://discord.com/community

### resource_product_research
16. Exploding Topics — https://explodingtopics.com/
17. LiveCodeBench — https://livecodebench.github.io/leaderboard.html
18. SWE-bench Verified — https://www.swebench.com/verified.html
19. GPQA Benchmark — https://github.com/idavidrein/gpqa
20. ARC Prize — https://arcprize.org/leaderboard
21. Humanity's Last Exam — https://lastexam.ai/
22. EvalPlus Leaderboard — https://evalplus.github.io/leaderboard.html
23. Aider Polyglot Leaderboard — https://aider.chat/docs/leaderboards/
24. Scale Labs Leaderboards — https://labs.scale.com/leaderboard

### resource_learning_news
25. The Rundown AI — https://www.therundown.ai/
26. State of AI Report — https://www.stateof.ai/

### resource_social_data
27. TikHub — https://tikhub.io/
28. JustOneAPI — https://docs.justoneapi.com/zh/api/
29. SocialDataX — https://socialdatax.com/api-docs/
30. ScrapeCreators — https://scrapecreators.com/
31. EnsembleData — https://ensembledata.com/

## 技术实战

### 删除：打不开

无。

### 删除：不流行或已不是原产品

无。

### 新增

无。

### 地址更正（产品还在，旧地址不对）

- GitHub Engineering: https://github.blog/engineering/ → https://blog.github.com/engineering/

- Stripe Engineering: https://stripe.com/blog/engineering → https://stripe.dev/blog/topic/engineering

### 现有顺序

### tech_official_docs
1. MDN Web Docs — https://developer.mozilla.org/
2. React Docs — https://react.dev/
3. Next.js Docs — https://nextjs.org/docs
4. Node.js Docs — https://nodejs.org/en/docs
5. OpenAI Docs — https://developers.openai.com/api/docs
6. Anthropic Docs — https://platform.claude.com/docs/en/docs/intro-to-claude
7. Model Context Protocol — https://modelcontextprotocol.io/introduction

### tech_tutorials
8. freeCodeCamp — https://www.freecodecamp.org/
9. web.dev — https://web.dev/
10. roadmap.sh — https://roadmap.sh/

### tech_official_docs
11. OpenClaw 官方文档 — https://docs.openclaw.ai/
12. GitHub — openclaw/openclaw — https://github.com/openclaw/openclaw
13. ClawHub 技能市场 — https://clawhub.ai/

### tech_deploy_ops
14. Docker Docs — https://docs.docker.com/
15. Kubernetes Documentation — https://kubernetes.io/docs/home/
16. Vercel Docs — https://vercel.com/docs
17. Cloudflare Docs — https://developers.cloudflare.com/

### tech_tutorials
18. Next.js Learn — https://nextjs.org/learn
19. CSS-Tricks — https://css-tricks.com/
20. Smashing Magazine — https://www.smashingmagazine.com/
21. OpenAI Cookbook — https://developers.openai.com/cookbook

### tech_official_docs
22. LangChain Overview — https://docs.langchain.com/oss/python/langchain/overview
23. LlamaIndex Framework — https://developers.llamaindex.ai/python/framework/
24. AutoGen — https://microsoft.github.io/autogen/stable/
25. CrewAI Documentation — https://docs.crewai.com/
26. Getting Started — 官方入门指南 — https://docs.openclaw.ai/start/getting-started
27. Discord 社区 — https://discord.com/invite/clawd
28. OpenClaw — Wikipedia — https://en.wikipedia.org/wiki/OpenClaw
29. ClawHub 官方文档 — https://docs.openclaw.ai/clawhub

### tech_tutorials
30. Hugging Face Learn — https://huggingface.co/learn

### tech_workflows
31. GitHub Actions Docs — https://docs.github.com/en/actions
32. n8n Docs — https://docs.n8n.io/
33. Make Help Center — https://help.make.com/
34. Zapier Blog — https://zapier.com/blog/
35. Temporal Docs — https://docs.temporal.io/
36. Apache Airflow Docs — https://airflow.apache.org/docs/
37. Cloudflare Workflows — https://developers.cloudflare.com/workflows/

### tech_deploy_ops
38. Netlify Docs — https://docs.netlify.com/
39. Render Docs — https://render.com/docs
40. Fly.io Docs — https://docs.fly.io/
41. 阿里云 — 部署 OpenClaw 构建钉钉 AI 助理 — https://help.aliyun.com/zh/simple-application-server/use-cases/quickly-deploy-and-use-openclaw
42. 阿里云 — AppFlow 集成企业微信 — https://help.aliyun.com/zh/simple-application-server/use-cases/openclaw-enterprise-wechat-integration
43. 腾讯云 — OpenClaw 接入飞书保姆级教程 — https://cloud.tencent.com/developer/article/2625073
44. 腾讯云 — OpenClaw 接入企业微信完全指南 — https://cloud.tencent.com/developer/article/2625147
45. DigitalOcean — One-Click Deploy OpenClaw — https://www.digitalocean.com/community/tutorials/how-to-run-openclaw
46. Hostinger — How to Set Up OpenClaw on a Private Server — https://www.hostinger.com/tutorials/how-to-set-up-openclaw
47. AWS 中国博客 — 基于 Mac 实例部署 OpenClaw — https://aws.amazon.com/cn/blogs/china/openclaw-deployment-aws-mac/
48. 阿里云 — 2026年 OpenClaw 极速部署教程（更新版） — https://developer.aliyun.com/article/1710373
49. 阿里云 — OpenClaw 一键秒级部署全攻略指南 — https://developer.aliyun.com/article/1710471
50. 阿里云 — OpenClaw 部署保姆级教程：接入微信/飞书/钉钉/QQ — https://developer.aliyun.com/article/1710679
51. Vercel — OpenClaw 官方集成指南 — https://vercel.com/docs/ai-gateway/chat-platforms/openclaw
52. 阿里云百炼 — OpenClaw 接入指南 — https://help.aliyun.com/zh/model-studio/openclaw
53. 保姆级飞书对接教程 — 手把手搭建 AI 助手 — https://www.cnblogs.com/catchadmin/p/19556552
54. Bright Data — Build a WhatsApp AI Assistant with OpenClaw — https://brightdata.com/blog/ai/openclaw-with-bright-data
55. 部署 OpenClaw：开源 AI 个人助手从安装到 QQ 机器人接入 — https://catcat.blog/2026/03/deploy-openclaw-ai-assistant
56. 微信养龙虾：OpenClaw 微信插件 Clawbot 发布 — https://www.youtube.com/watch?v=KZKT27Gk9lA
57. Langfuse Docs — https://langfuse.com/docs/
58. Helicone Docs — https://docs.helicone.ai/
59. OpenLIT — https://docs.openlit.io/latest/
60. Arize AX — https://www.arize.com/docs/ax

### tech_case_studies
61. Vercel Blog — https://vercel.com/blog
62. GitHub Engineering — https://blog.github.com/engineering/
63. Cloudflare Blog — https://blog.cloudflare.com/
64. Stripe Engineering — https://stripe.dev/blog/topic/engineering
65. Shopify Engineering — https://shopify.engineering/

## Craft 开源创作软件

### 删除：打不开

无。

### 删除：不流行或已不是原产品

无。

### 新增

无。

### 现有顺序

### craft_ai
1. ArtCraft Studio — https://github.com/storytold/artcraft/releases/latest

### craft_design
2. PhotoCraft — https://github.com/storytold/photocraft/releases/latest
3. VectorCraft — https://github.com/storytold/vectorcraft/releases/latest
4. LightCraft — https://github.com/storytold/lightcraft/releases/latest
5. DesignCraft — https://github.com/storytold/designcraft/releases/latest
6. FigCraft — https://github.com/storytold/figcraft/releases/latest
7. TextureCraft — https://github.com/storytold/texturecraft/releases/latest
8. MaterialCraft — https://github.com/storytold/materialcraft/releases/latest

### craft_video
9. FilmCraft — https://github.com/storytold/filmcraft/releases/latest
10. EffectCraft — https://github.com/storytold/effectcraft/releases/latest
11. AniCraft — https://github.com/storytold/anicraft/releases/latest

### craft_audio
12. SoundCraft — https://github.com/storytold/soundcraft/releases/latest

### craft_cad
13. CADCraft — https://github.com/storytold/cadcraft/releases/latest

### craft_office
14. WordCraft — https://github.com/storytold/wordcraft/releases/latest
15. GridCraft — https://github.com/storytold/gridcraft/releases/latest
16. DeckCraft — https://github.com/storytold/deckcraft/releases/latest
17. PdfCraft — https://github.com/storytold/pdfcraft/releases/latest

### craft_dev
18. Craft Anything — https://github.com/storytold/craft-anything/releases/latest

### craft_third
19. SolidCraft — https://github.com/tangency-labs/solidcraft/releases/latest
20. MailCraft — https://github.com/UCS-Care-Group/mailcraft/releases/latest

## AI搜索

### 删除：打不开

无。

### 删除：不流行或已不是原产品

无。

### 新增

- Perplexity — https://www.perplexity.ai/

- 夸克 — https://www.quark.cn/

- 秘塔 AI 搜索 — https://metaso.cn/

- 纳米 AI 搜索 — https://www.n.cn/

- You.com — https://you.com/

- Consensus — https://consensus.app/

- Elicit — https://elicit.com/

- SciSpace — https://scispace.com/

- Semantic Scholar — https://www.semanticscholar.org/

- Connected Papers — https://www.connectedpapers.com/

- ResearchRabbit — https://www.researchrabbit.ai/

- Scite — https://scite.ai/

- AMiner — https://www.aminer.cn/

- Phind — https://www.phind.com/

- Exa — https://exa.ai/

- Context7 — https://context7.com/

- AlphaSense — https://www.alpha-sense.com/

- Koyfin — https://www.koyfin.com/

- Seeking Alpha — https://seekingalpha.com/

- Yahoo Finance — https://finance.yahoo.com/

- Product Hunt — https://www.producthunt.com/

- G2 — https://www.g2.com/

- Crunchbase — https://www.crunchbase.com/

- Similarweb — https://www.similarweb.com/

- AlternativeTo — https://alternativeto.net/

### 现有顺序

### life_search
1. Perplexity — https://www.perplexity.ai/
2. 夸克 — https://www.quark.cn/
3. 秘塔 AI 搜索 — https://metaso.cn/
4. 纳米 AI 搜索 — https://www.n.cn/
5. You.com — https://you.com/

### academic_search
6. Consensus — https://consensus.app/
7. Elicit — https://elicit.com/
8. SciSpace — https://scispace.com/
9. Semantic Scholar — https://www.semanticscholar.org/
10. Connected Papers — https://www.connectedpapers.com/
11. ResearchRabbit — https://www.researchrabbit.ai/
12. Scite — https://scite.ai/
13. AMiner — https://www.aminer.cn/

### programming_search
14. Phind — https://www.phind.com/
15. Exa — https://exa.ai/
16. Context7 — https://context7.com/

### finance_search
17. AlphaSense — https://www.alpha-sense.com/
18. Koyfin — https://www.koyfin.com/
19. Seeking Alpha — https://seekingalpha.com/
20. Yahoo Finance — https://finance.yahoo.com/

### product_search
21. Product Hunt — https://www.producthunt.com/
22. G2 — https://www.g2.com/
23. Crunchbase — https://www.crunchbase.com/
24. Similarweb — https://www.similarweb.com/
25. AlternativeTo — https://alternativeto.net/

## 检查过但保留

- **Illustroke** https://illustroke.com/ 已恢复。首页 HTML 没有标题、根节点是空的，这是客户端渲染，不是下线。`/assets/index-BitnMcDF.js` 约 1.2 MB 且包含 Illustroke，`/preview.jpg` 返回 200。放回 AI 设计的插画子类，排在 Recraft 之后、与 Ilus / Pictographic / illostration 一组。
- **豆包 MarsCode** 复查后不恢复。见 AI 编程删除说明。
- 其余按“空白页或已换成别的产品”删掉的条目复查后仍不是原产品，因此不恢复：DreamStudio 跳到 brandstudio.com；Rephrase.ai 跳到写作工具 rephraseai.com；Simulai 现在是波兰语建站服务；悦音配音跳到百度语音识别 API 文档；Plandex 现站是 “AI marketing manager”；PromptVine 返回验证页且先前跳到 moxby.com；Vellum 排行榜跳到 llmleaderboard.com，页面只在作者链接里提到 Vellum，榜单本身不是 Vellum 产品。
- **W3School 中文网** https://www.w3school.com.cn/ 两次都是 HTTP 503。没有停放页或关闭声明，不能当成永久下线。另补了仍可打开的菜鸟教程和 W3Schools。
- **爱名网** https://www.22.cn/ 从这个主机访问出现 HTTP/2 协议错误，不是域名不存在。
- **Lazada 各站卖家中心** 返回登录跳转循环（tbpass），是卖家后台的反爬，不是站点关闭。
- **京东** www.jd.com 从美国 IP 跳到 corporate.jd.com。这是地区跳转，中国访问仍是商城。
- **小红书** 从美国 IP 跳到 rednote.com。保留原地址。
- **eBay 前台** www.ebay.com 和 www.ebay.co.uk 对这个数据中心 IP 返回 403，标题是 “Error Page | eBay”。卖家中心 https://www.ebay.com/sellercenter 返回 200。这是反爬，不是站点死亡。
- **Facebook、WhatsApp、Reddit、GoDaddy、Canva、Civitai、Midjourney、Leonardo、Lovable、Etsy、PayPal、Namecheap、Perplexity、Phind、Product Hunt、G2、Claude** 返回 403 或验证页。产品仍在，按机器人拦截保留。
- **Sedo** 页面含 “for sale”，那是它的域名交易业务，不是域名停放。
- **This Person Does Not Exist** 正文里的 domain 字样是误报，站点本身可打开。
- **Hotjar** 跳到 Contentsquare 的 Hotjar 官方页，产品还在，已改地址。
- **Remove.bg** 跳到 Canva 去背景，并带有 sunsetting 参数。已把卡片指到 Canva 的功能页。
- **Wish** merchant.wish.com 仍是卖家站，wish.com 会跳到 wish.shop。平台还在，只是不再靠前。
- **SciSpace** 被 CloudFront 拦截（403），域名和产品仍在，已收入学术搜索。
- **Sora** 没有新增。OpenAI 帮助中心有停用说明：https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation 。sora.com 只返回验证页，不能当作仍在运营的产品入口。
- **Windsurf / Codeium** 没有新增。codeium.com 和 windsurf.com 现在跳到 devin.ai/desktop。目录里已有 Devin。
- **Devv** 没有从旧 AI 搜索备份恢复。devv.ai 跳到无关产品 Multica。
- **coze.cn** 当前标题是 “TRAE轻量版”。扣子使用仍可打开的 https://www.coze.com/ 。
- **OpenClaw** 官方文档、仓库、ClawHub 和已能打开的部署教程都保留。这是本站专门整理的一组资料，不是按通用热度删的。
- **Craft 二十款** 发布页返回 HTTP 200，作为成套软件保留，不按通用设计工具的热度删除或重排。
- **GitHub Skills** 仓库路径都能打开。没有新的 Skills.sh 安装量，所以不改 2026-11-21 的顺序。
- 以下站点能打开，但无法用流量或下载量判断热度，因此保留：Meoo、Hocoos、Ilus AI、illostration、Codiga、Ranktank、PatternedAI、Logo Diffusion、PublicPrompts、Lex、IBM Watson TTS、Zeroscope、Wallpaper Engine、Koala Inspector、各指纹浏览器、国内 ERP。

## 未能完整核实的部分

- 没有取到第三方流量排名。排序没有使用编造的访问量。
- Skills.sh 安装量没有更新到 2026-12-11。
- Craft 软件只确认了 GitHub Releases 页可打开，没有安装客户端。
- W3School 中文网和爱名网没有从第二个中国网络复核；按“不能仅因本机失败就删除”保留。
- 部分 403 站点没有用真实浏览器点过验证码。它们是已知产品的官方域名，按拦截而不是下线处理。
