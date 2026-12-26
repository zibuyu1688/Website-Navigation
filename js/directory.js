// The static build and browser share the same catalog, navigation and card renderer.
(() => {
  'use strict';
  const building = typeof module !== 'undefined' && !!module.exports;
  const en = document.documentElement.lang === 'en';
  const page = document.documentElement.dataset.page || 'home';
  const slugs = {
    overseas: 'overseas-search',
    seller_ai: 'ecommerce-ai',
    finance: 'seller-fees',
    media: 'tiktok-research',
    ai_writing: 'ai-listing-copy',
    translate: 'product-translation',
    customer: 'customer-support',
    seller_hubs: 'seller-centers',
    sourcing: 'product-sourcing',
    ip: 'patents-trademarks',
    website: 'store-builders',
    traffic: 'seo-geo-tools',
    ecommerce_zone: 'product-content',
    marketing: 'ad-research',
    fulfillment: 'order-tracking',
    ai_chat: 'ai-assistants',
    ai_image: 'ai-image-tools',
    ai_video: 'ai-video-tools',
    ai_search: 'ai-search',
    browser_plugins: 'browser-plugins',
  };
  function href(key, english = en) {
    const slug = slugs[key];
    const path = slug ? (english ? 'en-' : '') + slug : english ? 'en' : '';
    const url = !building && location.protocol === 'file:' ? (path || 'index') + '.html' : '/' + path;
    return url + (!slug && key !== 'home' ? '#' + key : '');
  }
  const routeLink = (key) => '<a data-route="' + key + '" href="' + href(key) + '">';
  const tr = (zh, english) => (en ? english : zh);
  const logos = {
    google: 'favicon/google.svg',
    amazon: 'favicon/亚马逊卖家中心.svg',
    1688: 'favicon/1688.svg',
    adspy: 'favicon/ADSPY.svg',
    ahrefs: 'favicon/Ahrefs.svg',
    'amazon brand analytics': 'favicon/Amazon Brand Analytics.svg',
    builtwith: 'favicon/BuiltWith.svg',
    capcut: 'assets/directory/capcut.svg',
    chatgpt: 'favicon/CHATGPT.svg',
    'claude-color': 'assets/directory/claude-color.svg',
    'copilot-color': 'assets/directory/copilot-color.svg',
    cursor: 'assets/directory/cursor.svg',
    'cursor-color': 'assets/directory/cursor-color.svg',
    deepseek: 'favicon/deepseek.svg',
    'deepseek-color': 'assets/directory/deepseek-color.svg',
    'dify-color': 'assets/directory/dify-color.svg',
    'doubao-color': 'assets/directory/doubao-color.svg',
    ebay: 'favicon/ebay.svg',
    elevenlabs: 'assets/directory/elevenlabs.svg',
    facebook: 'favicon/Facebook.svg',
    'figma-color': 'assets/directory/figma-color.svg',
    firefly: 'favicon/Firefly.svg',
    flux: 'assets/directory/flux.svg',
    gemini: 'favicon/gemini.svg',
    'gemini-color': 'assets/directory/gemini-color.svg',
    github: 'assets/directory/github.svg',
    githubcopilot: 'assets/directory/githubcopilot.svg',
    'google analytics': 'favicon/Google Analytics.svg',
    grammarly: 'favicon/grammarly.svg',
    grok: 'assets/directory/grok.svg',
    'huggingface-color': 'assets/directory/huggingface-color.svg',
    'ico-flair.ai': 'assets/directory/ico-flair.ai.png',
    'ico-helium10.com': 'assets/directory/ico-helium10.com.png',
    'ico-junglescout.com': 'assets/directory/ico-junglescout.com.png',
    'ico-pebblely.com': 'assets/directory/ico-pebblely.com.png',
    'ico-photoroom.com': 'assets/directory/ico-photoroom.com.png',
    'ico-sellersprite.com': 'assets/directory/ico-sellersprite.com.png',
    'ico-sorftime.com': 'assets/directory/ico-sorftime.com.png',
    'ico-tikhub.io': 'assets/directory/ico-tikhub.io.png',
    'ico-we.shop': 'assets/directory/ico-we.shop.png',
    'ico-xiazaitool.com': 'assets/directory/ico-xiazaitool.com.png',
    instagram: 'favicon/Instagram.svg',
    'jasper ai': 'favicon/Jasper AI.svg',
    'jimeng-color': 'assets/directory/jimeng-color.svg',
    'kimi-color': 'assets/directory/kimi-color.svg',
    'kling-color': 'assets/directory/kling-color.svg',
    linkedin: 'favicon/linkedin.svg',
    'lovable-color': 'assets/directory/lovable-color.svg',
    'matomo analytics': 'favicon/Matomo Analytics.svg',
    'meta ads library': 'favicon/Meta Ads Library.svg',
    midjourney: 'assets/directory/midjourney.svg',
    'moz pro': 'favicon/Moz Pro.svg',
    'n8n-color': 'assets/directory/n8n-color.svg',
    notion: 'assets/directory/notion.svg',
    openai: 'assets/directory/openai.svg',
    'perplexity-color': 'assets/directory/perplexity-color.svg',
    pinterest: 'favicon/pinterest.svg',
    qq: 'favicon/qq.svg',
    'qwen-color': 'assets/directory/qwen-color.svg',
    reddit: 'favicon/reddit.svg',
    runway: 'assets/directory/runway.svg',
    semrush: 'favicon/semrush.svg',
    'si-cloudflare': 'assets/directory/si-cloudflare.svg',
    'si-shopify': 'assets/directory/si-shopify.svg',
    'si-stripe': 'assets/directory/si-stripe.svg',
    'si-webflow': 'assets/directory/si-webflow.svg',
    'si-woocommerce': 'assets/directory/si-woocommerce.svg',
    'si-wordpress': 'assets/directory/si-wordpress.svg',
    similarweb: 'favicon/similarweb.svg',
    snapchat: 'favicon/Snapchat.svg',
    spyfu: 'favicon/Spyfu.svg',
    'stable diffusion': 'favicon/Stable Diffusion.svg',
    telegram: 'favicon/telegram.svg',
    tiktok: 'favicon/tiktok.svg',
    v0: 'assets/directory/v0.svg',
    vercel: 'assets/directory/vercel.svg',
    wappalyzer: 'favicon/wappalyzer.svg',
    whatsapp: 'favicon/whatsapp.svg',
    x: 'favicon/X.svg',
    youtube: 'favicon/youtube.svg',
    京东: 'favicon/京东.svg',
    唯品会: 'favicon/唯品会.svg',
    天猫: 'favicon/天猫.svg',
    小红书: 'favicon/小红书.svg',
    微信: 'favicon/微信.svg',
    微信公众号: 'favicon/微信公众号.svg',
    微信视频号: 'favicon/微信视频号.svg',
    微博: 'favicon/微博.svg',
    快手: 'favicon/快手.svg',
    抖音: 'favicon/抖音.svg',
    日本站后台: 'favicon/日本站后台.svg',
    智谱清言: 'favicon/智谱清言.svg',
    淘宝: 'favicon/淘宝.svg',
    美国前台: 'favicon/美国前台.svg',
    英国站后台: 'favicon/英国站后台.svg',
    讯飞星火: 'favicon/讯飞星火.svg',
    通义千问: 'favicon/通义千问.svg',
    速卖通: 'favicon/速卖通.svg',
  };
  const brandIcons = {
    ChatGPT: 'openai',
    Codex: 'openai',
    Claude: 'claude-color',
    'Claude Code': 'claude-color',
    Gemini: 'gemini-color',
    DeepSeek: 'deepseek-color',
    'Perplexity AI': 'perplexity-color',
    Perplexity: 'perplexity-color',
    Cursor: 'cursor-color',
    'Kling AI': 'kling-color',
    Kimi: 'kimi-color',
    即梦AI: 'jimeng-color',
    通义千问: 'qwen-color',
    'Qwen Chat': 'qwen-color',
    豆包: 'doubao-color',
    'Microsoft Copilot': 'copilot-color',
    'GitHub Copilot': 'githubcopilot',
    Dify: 'dify-color',
    'Hugging Face': 'huggingface-color',
    Lovable: 'lovable-color',
    n8n: 'n8n-color',
    'Figma AI': 'figma-color',
    'Notion AI': 'notion',
    'Runway Gen-4.5': 'runway',
    'Runway ML': 'runway',
    Shopify: 'si-shopify',
    WooCommerce: 'si-woocommerce',
    WordPress: 'si-wordpress',
    Cloudflare: 'si-cloudflare',
    Stripe: 'si-stripe',
    Webflow: 'si-webflow',
    'Twitter/X': 'x',
    微信视频号下载器: '微信视频号',
    'X / Twitter 视频下载器': 'x',
    'YouTube 下载器 · yt-dlp': 'youtube',
    '抖音 / TikTok 下载器': '抖音',
    下载狗: 'ico-xiazaitool.com',
    'Helium 10': 'ico-helium10.com',
    '卖家精灵 SellerSprite': 'ico-sellersprite.com',
    Photoroom: 'ico-photoroom.com',
    WeShop: 'ico-we.shop',
    'Jungle Scout': 'ico-junglescout.com',
    Sorftime: 'ico-sorftime.com',
    'Flair.ai': 'ico-flair.ai',
    Pebblely: 'ico-pebblely.com',
    TikHub: 'ico-tikhub.io',
    'Jimeng AI': 'jimeng-color',
    'Tongyi Qianwen': 'qwen-color',
    Doubao: 'doubao-color',
    SellerSprite: 'ico-sellersprite.com',
    'WeChat Channels Downloader': '微信视频号',
    'X / Twitter Video Downloader': 'x',
    'YouTube Downloader · yt-dlp': 'youtube',
    'Douyin / TikTok Downloader': '抖音',
    'Download Dogs': 'ico-xiazaitool.com',
    'FLUX.1': 'flux',
    WeChat: '微信',
    RedNote: '小红书',
    'WeChat Official Accounts': '微信公众号',
    'WeChat Channels': '微信视频号',
    Douyin: '抖音',
  };
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  const paths = {
    shield: 'M12 2 21 6v6q0 6-9 10-9-4-9-10V6Zm-4 10 3 3 5-6',
    trend: 'M3 18 10 11 14 15 21 6M14 6h7v7',
    truck:
      'M2 18V5h13v12M15 9h4l3 4v5h-2M8 18h8M2 18h2m4 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    wallet: 'M20 9V6H5a2 2 0 0 1 0-4h13M3 4v15a2 2 0 0 0 2 2h15v-5m1-6h-5a3 3 0 0 0 0 6h5zm-5 3h.2',
    megaphone: 'M3 9h5l12-5v16L8 15H3ZM8 9v6l2 6H6l-2-6',
    file: 'M4 3h11l5 5v13H4zM14 3v6h6M8 12h8M8 16h6',
    seal: 'M16 9a5 5 0 1 1-10 0 5 5 0 1 1 10 0M8 14l-2 8 5-3 5 3-2-8',
    stamp: 'M3 21h18M4 17v-3q0-2 3-2h2V9a4 4 0 1 1 6 0v3h2q3 0 3 2v3Z',
    calc: 'M4 3h16v18H4zM8 7h8M8 12h.1m4 0h.1m4 0h.1M8 16h.1m4 0h.1m4 0h.1',

    menu: 'M4 5h16v14H4zM10 5v14',
    star: 'M12 2.5l3 6 6.7 1-4.9 4.7 1.2 6.7-6-3.1-6 3.1 1.2-6.7-4.9-4.7 6.7-1Z',
    moon: 'M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
    home: 'M3 10 12 3l9 7v10q0 1-1 1H4q-1 0-1-1ZM9 21v-7h6v7',
    history: 'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l3 2',
    grid: 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
    list: 'M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11',
    down: 'M6 9l6 6 6-6',
    right: 'M9 6l6 6-6 6',
    x: 'M6 6l12 12M6 18 18 6',
    chat: 'M21 11.5a9 8.5 0 0 1-9 8.5 10 10 0 0 1-4-.8L3 21l1.4-5A9 8.5 0 1 1 21 11.5ZM8 11.5h.1m3.9 0h.1m3.9 0h.1',
    pen: 'M4 20l1-5L17 3a2 2 0 0 1 3 3L8 19ZM14 6l4 4M12 21h9',
    picture:
      'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5Q3 3 5 3ZM3 17l5-5 4 4 4-5 5 5M10 8a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 1 1 2.8 0',
    bag: 'M5 7h14l2 14H3ZM9 10V6a3 3 0 0 1 6 0v4',
    video: 'M4 5h10q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2Zm12 5 6-4v12l-6-4',
    audio: 'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',
    design: 'M3 9l6-6h6l6 6-9 12Zm0 0h18M9 3l-2 6 5 12 5-12-2-6',
    code: 'm7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18',
    idea: 'M9 17c0-4-4-4-4-8a7 7 0 1 1 14 0c0 4-4 4-4 8ZM10 21h4',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
    globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3Q4 12 12 21Q20 12 12 3',
    social:
      'M16 21v-2a6 5 0 0 0-6-5H8a6 5 0 0 0-6 5v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 3 0 7m1 4q4 1 4 6',
    store: 'M3 11v10h18V11M2 9l2-6h16l2 6q-2 5-5 1-2 4-5 0-2 4-5 0-3 4-5-1Zm7 12v-6h6v6',
    download: 'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',
    book: 'M12 6Q8 3 2 5v15q5-2 10 0 5-2 10 0V5q-6-2-10 1Zm0 0v14',
    box: 'M3 7l9-5 9 5v10l-9 5-9-5Zm0 0 9 5 9-5m-9 5v10',
    shuffle: 'M20 10a8 8 0 0 0-14-4L3 9M3 4v5h5M4 14a8 8 0 0 0 14 4l3-3m0 5v-5h-5',
    spark: 'M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Zm9-2v6m-3-3h6',
  };
  const ic = (n) =>
    '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + paths[n] + '"/></svg>';
  const esc = (t) =>
    String(t ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('"', '&quot;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');
  const cats = {
    local_market: [tr('国内电商', 'China'), 'store'],
    global_market: [tr('跨境电商', 'Global'), 'globe'],
    popular_ai: [tr('热门 AI', 'Popular AI'), 'spark'],
    seller_ai: [tr('电商 AI', 'AI for sellers'), 'spark'],
    toolbox: [tr('电商工具箱', 'Toolkit'), 'calc'],
    design_tools: [tr('图片处理与设计', 'Image tools'), 'picture'],
    home: ['首页推荐', 'home'],
    all: ['全部工具', 'grid'],
    recent: ['最近使用', 'history'],
    latest: [tr('近期收录', 'New arrivals'), 'spark'],
    seller_hubs: [tr('商家后台', 'Seller centers'), 'store'],
    ecommerce: [tr('平台前台与入驻', 'Marketplaces'), 'bag'],
    sourcing: [tr('选品与货源', 'Sourcing'), 'trend'],
    ip: [tr('专利与商标', 'Patents & marks'), 'shield'],
    compliance: [tr('关税、条码与合规', 'Trade compliance'), 'file'],
    website: [tr('独立站搭建', 'Store builders'), 'globe'],
    hosting: [tr('域名与服务器', 'Domains & hosting'), 'code'],
    traffic: [tr('SEO 与 GEO', 'SEO & GEO'), 'search'],
    insights: [tr('网站分析与转化', 'Web analytics'), 'trend'],
    ecommerce_zone: [tr('商品图与文案', 'Product content'), 'picture'],
    assets: [tr('设计素材与样机', 'Creative assets'), 'design'],
    media: [tr('社媒数据', 'Social data'), 'social'],
    marketing: [tr('广告与营销日历', 'Ads & calendars'), 'megaphone'],
    partners: [tr('达人与联盟分销', 'Creators & affiliates'), 'social'],
    publicity: [tr('品牌公关与外链', 'PR & outreach'), 'file'],
    social: [tr('社交平台与问答', 'Social & forums'), 'chat'],
    customer: [tr('客服与复购', 'CRM & retention'), 'chat'],
    fulfillment: [tr('订单、ERP 与物流', 'ERP & shipping'), 'truck'],
    finance: [tr('收款、利润与风控', 'Payments & profit'), 'wallet'],
    accounts: [tr('店铺浏览器与网络', 'Browsers & proxies'), 'globe'],
    contact: [tr('邮箱与通信', 'Email & phone'), 'chat'],
    hiring: [tr('团队与外包', 'Teams & hiring'), 'social'],
    resources: [tr('电商学习与资讯', 'Seller education'), 'book'],
    overseas: [tr('海外搜索与获客', 'Global prospecting'), 'search'],
    discovery: [tr('搜索与在线工具', 'Search & utilities'), 'search'],
    browser_plugins: [tr('浏览器插件', 'Browser extensions'), 'globe'],
    video_downloads: [tr('视频与图片下载', 'Media downloads'), 'download'],
    agents: [tr('AI 办公助手', 'AI assistants'), 'spark'],
    notes: [tr('云笔记与知识库', 'Notes & wikis'), 'book'],
    documents: [tr('协作文档与表格', 'Docs & tables'), 'file'],
    drives: [tr('云盘与同步', 'Cloud storage'), 'box'],
    diagrams: [tr('白板、原型与导图', 'Boards & diagrams'), 'design'],
    desktop: [tr('截图、PDF 与效率', 'Desktop & PDF'), 'box'],
    translate: [tr('翻译与本地化', 'Translation'), 'globe'],
    meetings: [tr('会议与转写', 'Meetings'), 'audio'],
    models: [tr('模型、评测与订阅', 'AI models & plans'), 'spark'],
    api_relay: [tr('AI 中转与接口', 'AI relays & APIs'), 'code'],
    ai_chat: ['AI 对话', 'chat'],
    ai_writing: ['AI 写作工具', 'pen'],
    ai_image: ['AI 绘画与修图', 'picture'],
    ai_video: ['AI 视频生成', 'video'],
    ai_audio: ['AI 音频与配音', 'audio'],
    ai_design: ['AI 设计工具', 'design'],
    ai_coding: ['AI 编程与自动化', 'code'],
    ai_prompts: ['AI 提示词', 'idea'],
    ai_search: ['AI 搜索', 'search'],
    tech_blog: ['技术实战', 'code'],
    craft_apps: ['开源创作软件', 'box'],
    github_repos: ['GitHub 开源精选', 'code'],
    saved: ['我的收藏', 'star'],
    results: ['搜索结果', 'search'],
  };
  if (en)
    for (const [id, label] of Object.entries({
      home: 'Home',
      all: 'All tools',
      recent: 'Recent',
      ai_chat: 'AI chat',
      ai_writing: 'AI writing',
      ai_image: 'AI images',
      ai_video: 'AI video',
      ai_audio: 'AI audio',
      ai_design: 'AI design',
      ai_coding: 'AI coding',
      ai_prompts: 'AI prompts',
      ai_search: 'AI search',
      tech_blog: 'Technical guides',
      craft_apps: 'Open-source apps',
      github_repos: 'GitHub Picks',
      saved: 'Favorites',
      results: 'Search results',
    }))
      cats[id][0] = label;
  const sub = en
    ? {
        workflow: 'Workflows',
        automation: 'Automation',
        design: 'Design',
        development: 'Development',
        research: 'Research',
        office: 'Office',
        writing: 'Writing',
        github_examples: 'Examples',
        ai_selection: 'Research',
        ai_model: 'AI models',
        product_photo: 'Photos',
        listing_writing: 'Listings',
        ad_assistant: 'Ads',
        general_assistant: 'General',
        professional_ai: 'Professional',
        role_play: 'Roleplay',
        multimodal_ai: 'Multimodal',
        international_ai: 'Global',
        general_image: 'Image generation',
        brand_design: 'Branding',
        background: 'Backgrounds',
        photo_enhancement: 'Enhancement',
        portrait: 'Portraits',
        anime: 'Anime',
        image_editing: 'Editing',
        fun_tools: 'Fun',
        professional_scene: 'Professional',
        painting_creation: 'Art',
        commercial_design: 'Design',
        image_postprocess: 'Editing',
        portrait_custom: 'Portraits',
        resource_model_community: 'Models & communities',
        resource_product_research: 'Product research',
        api_aggregator: 'One-stop API aggregators',
        api_infra: 'Low-cost open-model compute',
        api_gateway: 'No-markup routing gateways',
        api_selfhost: 'Open-source self-hosted relays',
        api_compare: 'Live API pricing & speed tests',
        resource_social_data: 'Social data',
        resource_learning_news: 'Learning & news',
        text_to_video: 'Text to video',
        video_editing: 'Editing',
        digital_human: 'Avatars',
        professional_video: 'Professional',
        short_video: 'Shorts',
        image_to_video: 'Image to video',
        animation: 'Animation',
        speech_driven: 'Lip sync',
        opensource_tools: 'Open source',
        tts: 'Text to speech',
        music_generation: 'Music',
        speech_to_text: 'Transcription',
        audio_editing: 'Editing',
        voice_conversion: 'Voice conversion',
        other_audio_tools: 'Other audio',
        model_reasoning: 'General writing',
        vertical_specialized: 'Specialized',
        productivity_longform: 'Long form',
        content_safety: 'Content checks',
        automation_workflow: 'Automation',
        cloud_ide: 'Cloud IDE',
        code_generation: 'Code generation',
        fullstack_dev: 'Full stack',
        natural_language_dev: 'Natural language',
        design_to_code: 'Design to code',
        code_review: 'Code review',
        low_code: 'Low code',
        'social-global': 'Global',
        'social-china': 'China',
        other: 'Other',
        amazon: 'Amazon',
        aliexpress: 'AliExpress',
        shopify: 'Store builders',
        shopee: 'Shopee',
        lazada: 'Lazada',
        ebay: 'eBay',
        'tiktok-shop': 'TikTok Shop',
        temu: 'Temu',
        'mercado-libre': 'Mercado Libre',
        tech_official_docs: 'Documentation',
        tech_tutorials: 'Tutorials',
        tech_deploy_ops: 'Deployment',
        tech_workflows: 'Workflows',
        tech_case_studies: 'Case studies',
        life_search: 'General',
        academic_search: 'Academic',
        programming_search: 'Programming',
        finance_search: 'Finance',
        product_search: 'Products',
        ui_ux: 'UI & UX',
        commerce_design: 'E-commerce',
        illustration: 'Illustration',
        special_tools: 'Specialized',
        model_design: '3D modeling',
        assistant_tools: 'Assistants',
        chinese_resources: 'Chinese',
        chatgpt_prompts: 'ChatGPT',
        prompt_platforms: 'Platforms',
        sd_tools: 'Stable Diffusion',
        visual_tools: 'Visuals',
        other_tools: 'Other',
        analytics: 'Analytics',
        backlink_submit: 'Submissions',
        seo: 'SEO',
        keyword: 'Keywords',
        payment: 'Payments',
        browser: 'Browsers',
        network: 'Networking',
        domain: 'Domains',
        erp: 'ERP',
        server: 'Servers',
        learning: 'Learning',
        content: 'Content',
        'temp-mail': 'Temporary mail',
        'ip-proxy': 'IP proxies',
        backlink: 'Backlinks',
        craft_ai: 'Generative AI',
        craft_design: 'Design',
        craft_video: 'Video',
        craft_audio: 'Audio',
        craft_cad: 'CAD',
        craft_office: 'Office',
        craft_dev: 'Development',
        craft_third: 'Community',
        seller_plugin: 'Seller tools',
        scraping_plugin: 'Scraping & data',
        design_plugin: 'Design & front-end',
      }
    : {
        workflow: '通用流程',
        automation: '自动化',
        design: '设计',
        development: '开发',
        research: '研究',
        office: '办公',
        writing: '写作',
        github_examples: '案例库',
        ai_selection: '选品分析',
        ai_model: 'AI 模特',
        product_photo: '商品图片',
        listing_writing: '商品文案',
        ad_assistant: '广告投放',
        general_assistant: '通用助手',
        professional_ai: '专业助手',
        role_play: '角色扮演',
        multimodal_ai: '多模态',
        international_ai: '海外助手',
        painting_creation: '绘画创作',
        commercial_design: '商业设计',
        image_postprocess: '图像处理',
        portrait_custom: '人像定制',
        resource_model_community: '模型与社区',
        resource_product_research: '产品研究',
        api_aggregator: '一站式 API 聚合',
        api_infra: '低价开源算力云',
        api_gateway: '官方原价路由网关',
        api_selfhost: '开源自建中转工具',
        api_compare: 'API 实时比价与测速',
        resource_social_data: '社媒数据',
        resource_learning_news: '学习与资讯',
        text_to_video: '文生视频',
        video_editing: '视频编辑',
        digital_human: '数字人',
        professional_video: '专业视频',
        short_video: '短视频',
        image_to_video: '图生视频',
        animation: '动画',
        speech_driven: '口型同步',
        opensource_tools: '开源工具',
        tts: '语音合成',
        music_generation: '音乐生成',
        speech_to_text: '语音转文字',
        audio_editing: '音频编辑',
        voice_conversion: '声音转换',
        other_audio_tools: '其他音频',
        model_reasoning: '通用写作',
        vertical_specialized: '专业写作',
        productivity_longform: '长文与效率',
        content_safety: '内容检测',
        automation_workflow: '自动化',
        cloud_ide: '开发环境',
        code_generation: '代码生成',
        fullstack_dev: '全栈开发',
        natural_language_dev: '自然语言开发',
        design_to_code: '设计转代码',
        code_review: '代码审查',
        low_code: '低代码',
        'social-global': '海外社交',
        'social-china': '国内社交',
        other: '其他',
        amazon: '亚马逊',
        aliexpress: '速卖通',
        shopify: '独立站',
        shopee: 'Shopee',
        lazada: 'Lazada',
        ebay: 'eBay',
        'tiktok-shop': 'TikTok Shop',
        temu: 'Temu',
        'mercado-libre': '美客多',
        tech_official_docs: '官方文档',
        tech_tutorials: '教程',
        tech_deploy_ops: '部署运维',
        tech_workflows: '自动化流程',
        tech_case_studies: '案例拆解',
        life_search: '综合搜索',
        academic_search: '学术搜索',
        programming_search: '编程搜索',
        finance_search: '金融搜索',
        product_search: '产品搜索',
        ui_ux: '界面设计',
        commerce_design: '电商设计',
        illustration: '插画设计',
        special_tools: '专项工具',
        model_design: '三维设计',
        assistant_tools: '辅助工具',
        chinese_resources: '中文资源',
        chatgpt_prompts: 'ChatGPT',
        prompt_platforms: '综合平台',
        sd_tools: 'Stable Diffusion',
        visual_tools: '视觉创作',
        other_tools: '其他工具',
        analytics: '数据分析',
        backlink_submit: '外链提交',
        seo: 'SEO',
        keyword: '关键词',
        payment: '支付',
        browser: '浏览器',
        network: '网络',
        domain: '域名',
        erp: 'ERP',
        server: '服务器',
        learning: '学习',
        content: '内容',
        'temp-mail': '临时邮箱',
        'ip-proxy': 'IP 代理',
        backlink: '外链分析',
        craft_ai: 'AI 创作',
        craft_design: '设计',
        craft_video: '视频',
        craft_audio: '音频',
        craft_cad: 'CAD',
        craft_office: '办公',
        craft_dev: '开发',
        craft_third: '社区',
        seller_plugin: '卖家工具',
        scraping_plugin: '采集与数据',
        design_plugin: '设计与前端',
      };
  Object.assign(sub, {
    cn_agents: tr('国内办公助手', 'China assistants'),
    global_agents: tr('海外办公助手', 'Global assistants'),
    agent_build: tr('智能体搭建', 'Agent builders'),
    wiki: tr('知识库', 'Team wikis'),
    local_notes: tr('本地与双链', 'Local notes'),
    quick_notes: tr('随手记', 'Quick notes'),
    cloud_notes: tr('云笔记', 'Cloud notes'),
    shared_docs: tr('在线文档', 'Online docs'),
    tables: tr('多维表格', 'Databases'),
    cn_drives: tr('国内云盘', 'China storage'),
    global_drives: tr('海外云盘', 'Global storage'),
    prototype: tr('原型设计', 'Prototypes'),
    board: tr('协作白板', 'Whiteboards'),
    flow: tr('流程与导图', 'Diagrams'),
    screenshots: tr('截图与贴图', 'Screenshots'),
    launcher: tr('效率启动器', 'Launchers'),
    pdf_tools: tr('PDF 处理', 'PDF tools'),
    bilingual: tr('网页与 PDF 双语', 'Bilingual reading'),
    text_translate: tr('文本与文档', 'Text & documents'),
    dictionary: tr('划词与词典', 'Dictionaries'),
    localization: tr('文案本地化', 'Localization'),
    schedule: tr('会议预约', 'Scheduling'),
    transcript: tr('转写与字幕', 'Transcription'),
    conference: tr('视频会议', 'Video meetings'),
    site_builder: tr('建站系统', 'Store platforms'),
    registration: tr('域名注册', 'Registrars'),
    resale: tr('域名交易', 'Domain marketplaces'),
    lookup: tr('域名查询', 'Domain lookup'),
    registries: tr('注册局', 'Registries'),
    benchmarks: tr('模型评测', 'Benchmarks'),
    resource_product_research: tr('产品与营收研究', 'Product research'),
    misc_download: tr('视频工具', 'Video tools'),
    backlink_submit: tr('站长与收录', 'Webmaster tools'),
    media_cn: tr('国内社媒', 'China social'),
    media_tiktok: tr('TikTok 电商', 'TikTok Shop'),
    media_api: tr('社媒数据 API', 'Social data APIs'),
    media_voice: tr('达人与舆情', 'Creators & listening'),
    instagram_download: tr('Instagram 下载', 'Instagram downloads'),
    seller_skills: tr('跨境电商 Skills', 'Ecommerce skills'),
    email_archive: tr('营销邮件库', 'Email archives'),
    collections: tr('开放馆藏', 'Museum collections'),
    crowdfunding: tr('众筹新品', 'Crowdfunding'),
    clearance: tr('退货与清仓', 'Liquidation'),
    feedback: tr('消费者反馈', 'Buyer feedback'),
    answers: tr('海外问答', 'Q&A communities'),
    websearch: tr('综合搜索', 'Web search'),
    business_lookup: tr('企业名录与核验', 'Business directories & registers'),
    regional: tr('地区搜索', 'Regional search'),
    utility: tr('在线工具', 'Utilities'),
    diagnostics: tr('故障与安全', 'Service health'),
    stock: tr('实拍图库', 'Stock photos'),
    footage: tr('视频素材', 'Stock video'),
    vectors: tr('图标与插画', 'Icons & illustrations'),
    mockups: tr('产品样机', 'Mockups'),
    soundtrack: tr('音乐与音效', 'Music & sounds'),
    materials: tr('3D 与材质', '3D & textures'),
    tutorials: tr('电商教程', 'Seller tutorials'),
    operators: tr('X 电商作者', 'Ecommerce on X'),
    industry: tr('行业媒体与播客', 'News & podcasts'),
    profiles: tr('品牌与商家档案', 'Business profiles'),
    media_pr: tr('记者采访与公关', 'Digital PR'),
    press: tr('新闻稿分发', 'Press releases'),
    publishing: tr('内容专栏', 'Publishing'),
    guest_posts: tr('客座投稿与外链', 'Guest posts & outreach'),
    freelance: tr('海外自由职业', 'Freelance services'),
    virtual_assistant: tr('远程助理', 'Virtual assistants'),
    local_freelance: tr('国内兼职与外包', 'Freelance in China'),
    performance: tr('性能与无障碍', 'Performance & accessibility'),
    privacy: tr('隐私与同意管理', 'Privacy & consent'),
    geo: tr('GEO 与 AI 搜索', 'GEO & AI search'),
    seo_data: tr('SEO 数据分析', 'SEO analytics'),
    cashback: tr('返利与优惠', 'Cashback & deals'),
    domain_hosting: tr('域名与主机', 'Domains & hosting'),
    payment_gateway: tr('支付网关', 'Payment gateways'),
    phone_sms: tr('电话与短信', 'Phone & SMS'),
    creative_tools: tr('创作工具', 'Creative tools'),
    affiliate: tr('联盟分销', 'Affiliate marketing'),
    ugc: tr('UGC 素材', 'UGC production'),
    cro: tr('转化率优化', 'CRO'),
    bnpl: tr('先买后付', 'BNPL'),
    risk: tr('风控与拒付', 'Fraud & disputes'),
    dropship: tr('一件代发', 'Dropshipping'),
    pod: tr('POD 按需打印', 'Print on demand'),
    accounting: tr('对账与会计', 'Accounting'),
    business_mail: tr('企业邮箱与诊断', 'Business email'),
    teamwork: tr('团队协作', 'Teamwork'),
    aliases: tr('邮箱别名与转发', 'Email forwarding'),
    testdata: tr('测试数据', 'Test data'),
    public_sms: tr('公开短信', 'Public SMS'),
    sms: tr('短期短信', 'Temporary SMS'),
    phone: tr('网络电话与 SIM 卡', 'Phone & SIM'),
    fonts: tr('字体与授权', 'Fonts & licensing'),
    devices: tr('医疗器械列名', 'Device listings'),
    subscriptions: tr('AI 账号与订阅', 'AI subscriptions'),
    records: tr('法院与企业查询', 'Courts & companies'),
    barcode: tr('商品条码', 'Barcodes'),
    packing: tr('装柜与体积重', 'Load planning'),
    calendar: tr('营销日历', 'Marketing calendar'),
    support: tr('客服与工单', 'Support'),
    reviews: tr('商品评价', 'Reviews'),
    retention: tr('会员与复购', 'Retention'),
    official_guides: tr('官方指南', 'Official guides'),
    storefront: tr('店铺搭建', 'Storefront'),
    creator_ads: tr('达人合作', 'Creators'),
    packaging: tr('包装合规', 'Packaging'),
    fees: tr('平台费率', 'Fees'),
    marketing_skills: tr('营销技能', 'Marketing skills'),
    patent_search: tr('专利查询', 'Patent search'),
    patent_apply: tr('专利申请', 'Patent filing'),
    mark_search: tr('商标查询', 'Trademark search'),
    mark_apply: tr('商标注册', 'Trademark filing'),
    design_search: tr('外观查询', 'Design search'),
    design_apply: tr('外观注册', 'Design filing'),
    protection: tr('品牌维权', 'Brand protection'),
    domestic: tr('国内平台', 'China'),
    livestream: tr('内容电商', 'Social commerce'),
    amazon_hubs: tr('亚马逊后台', 'Amazon'),
    global_hubs: tr('跨境平台', 'Global'),
    wholesale: tr('批发货源', 'Wholesale'),
    trends: tr('趋势与竞品', 'Trends'),
    bestsellers: tr('亚马逊榜单与数据', 'Amazon charts'),
    translation: tr('多语种翻译', 'Translation'),
    creative: tr('广告素材库', 'Ad libraries'),
    ad_platform: tr('投放平台', 'Ad platforms'),
    tracking: tr('快递查询', 'Tracking'),
    crossborder: tr('跨境物流', 'International'),
    profit: tr('利润计算', 'Profit calculators'),
    exchange: tr('汇率换算', 'Exchange rates'),
    customs: tr('报关服务', 'Customs'),
    duty: tr('关税与税号', 'Tariffs & VAT'),
    safety: tr('产品召回', 'Safety alerts'),
  });
  const briefs = en
    ? {
        ChatGPT: ['AI chat', 'Write, analyze data and draw'],
        Claude: ['AI chat', 'Read documents and write code'],
        Gemini: ['Multimodal AI', 'Explore text, images and video'],
        DeepSeek: ['Reasoning', 'Solve problems step by step'],
        Midjourney: ['AI art', 'Turn prompts into images'],
        Cursor: ['AI coding', 'Write, explain and debug code'],
        Perplexity: ['AI search', 'Find answers with sources'],
        'Kling AI': ['AI video', 'Animate images and text'],
        'Helium 10': ['Product research', 'Analyze Amazon keywords'],
        SellerSprite: ['Product research', 'Track sales and keyword ranks'],
        Photoroom: ['Product photos', 'Remove backgrounds in bulk'],
        WeShop: ['Product photos', 'Create product and model shots'],
        'find-skills': ['Workflows', 'Find skills for a specific task'],
        'frontend-design': ['Design', 'Create interfaces and components'],
        'stop-slop': ['Writing', 'Edit out formulaic language'],
        dbskill: ['Writing', 'Refine headlines and hooks'],
      }
    : {
        ChatGPT: ['AI 对话', '写文案、分析数据和画图'],
        Claude: ['AI 对话', '读长文、理思路、写代码'],
        Gemini: ['多模态助手', '理解文本、图片和视频内容'],
        DeepSeek: ['推理助手', '逐步推理，解答复杂问题'],
        Midjourney: ['AI 绘画', '将文字描述转化为创意图像'],
        Cursor: ['AI 编程', '编写、解释和调试代码'],
        Perplexity: ['AI 搜索', '搜索网页，标注回答出处'],
        'Kling AI': ['AI 视频', '用文字或图片生成动态视频'],
        'Helium 10': ['选品分析', '分析亚马逊关键词需求'],
        '卖家精灵 SellerSprite': ['选品分析', '查竞品销量与关键词排名'],
        Photoroom: ['商品图片', '批量制作商品白底图'],
        'Jungle Scout': ['选品分析', '跟踪商品表现，估算销售潜力'],
        WeShop: ['商品图片', '生成模特图和场景图'],
        'Flair.ai': ['商品图片', '搭建拍摄场景，制作产品海报'],
        Pebblely: ['商品图片', '为商品照片更换背景'],
        Kimi: ['AI 对话', '整理长文档，提取关键信息'],
        豆包: ['AI 对话', '日常问答、写作与语音交流'],
        通义千问: ['AI 对话', '问答、写作与代码生成'],
        'GitHub Copilot': ['AI 编程', '补全代码并给出修改建议'],
        'Figma AI': ['界面设计', '生成页面草稿和设计元素'],
        'Hugging Face': ['模型社区', '探索模型、数据集和应用'],
        n8n: ['工作流自动化', '连接应用，自动处理任务'],
        即梦AI: ['视觉创作', '生成图片与短视频'],
        'stop-slop': ['写作', '精简套话，让文章读起来更自然'],
        dbskill: ['写作', '分析选题，打磨标题和文章开头'],
        'frontend-design': ['设计', '设计网页界面与交互组件'],
        'find-skills': ['通用流程', '按任务查找适用的 Agent Skills'],
      };
  const names = en ? {} : { 'Kling AI': '可灵 AI', '卖家精灵 SellerSprite': '卖家精灵' };

  const catalog = buildSellerCatalog({ ...sitesData, ai_search: aiSearchData }, en);
  const allowedURL = (value) => /^https?:\/\//i.test(value || '');
  const sellerLogos = {
    new_luopan: '抖音',
    new_star: '抖音',
    new_douyin: '抖音',
    new_xiaohong: '小红书',
    new_juguang: '小红书',
    new_xhs: '小红书',
    new_1688: '1688',
    new_sycm: '淘宝',
    new_amazon: 'amazon',
    new_fba: 'amazon',
    new_selleruni: 'amazon',
    new_fee: 'amazon',
    new_ebay: 'ebay',
    new_ytstudio: 'youtube',
    new_meta: 'facebook',
    new_pin: 'pinterest',
    new_wechat: '微信',
    new_whats: 'whatsapp',
    new_stripe: 'si-stripe',
    new_cowork: 'claude-color',
    new_claude: 'claude-color',
    new_voice: 'elevenlabs',
    new_pr: 'openai',
    new_pomelli: 'google',
    new_flow: 'google',
    new_ag: 'google',
    new_shopai: 'si-shopify',
    new_shopdev: 'si-shopify',
    new_shopflow: 'si-shopify',
    new_shophelp: 'si-shopify',
    new_shopapp: 'si-shopify',
    new_translate: 'si-shopify',
    new_inbox: 'si-shopify',
    gps: 'google',
    gads: 'google',
    googlemerchant: 'google',
    amzcalc: 'amazon',
    ama: 'amazon',
    amazonbrand: 'amazon',
    tb: '淘宝',
    alibaba: '1688',
    jd: '京东',
    dou: '抖音',
    wx: '微信视频号',
    ks: '快手',
    xhs: '小红书',
    shopcalc: 'si-shopify',
  };
  // Keep product-specific artwork when a portal returns the parent brand.
  const productIcons = {
    'https://wordpress.org/plugins/wordpress-seo/': 'assets/site-icons/5f5c4bb80d11698a.png',
    'https://apps.shopify.com/plug-in-seo': 'assets/site-icons/8c6d36fc5616affb.png',
    'www.tmall.com': 'favicon/天猫.svg',
    'leonardo.ai': 'favicon/Leonardo.AI.svg',
    // Code Ready tools share one domain, so each page is mapped by its full URL.
    'https://www.codeready.cn/PVAD.html': 'assets/site-icons/5d8987da243cb7db.png',
    'https://www.codeready.cn/calculator.html': 'assets/site-icons/0db11c90b2ed36d0.png',
    'https://www.codeready.cn/certificate.html': 'assets/site-icons/a63df0245ae5e6b0.svg',
    'https://www.codeready.cn/chequewriting.html': 'assets/site-icons/0eed1dc382ec183d.png',
    'https://www.codeready.cn/converter.html': 'assets/site-icons/f712b2c87462a8b5.png',
    'https://www.codeready.cn/delivery-note.html': 'assets/site-icons/19baf695f44118ec.svg',
    'https://www.codeready.cn/gradient-generator.html': 'assets/site-icons/3b59e96602f6e0bd.svg',
    'https://www.codeready.cn/hanghai.html': 'assets/site-icons/079dee1c081f2500.jpg',
    'https://www.codeready.cn/haoping-plugin.html': 'assets/site-icons/ca6ace86cadfe724.svg',
    'https://www.codeready.cn/hunternote.html': 'assets/site-icons/868dad6c145bffbb.jpg',
    'https://www.codeready.cn/image-resizer.html': 'assets/site-icons/2c8b78981357e9dc.svg',
    'https://www.codeready.cn/keyword-collector.html': 'assets/site-icons/2e87538eb8d1a472.svg',
    'https://www.codeready.cn/markdown-converter.html': 'assets/site-icons/b02d13c4cb10861b.png',
    'https://www.codeready.cn/marketing-grid.html': 'assets/site-icons/6f71cf6b601f3d57.png',
    'https://www.codeready.cn/product-catalog-generator.html': 'assets/site-icons/8e624b789faacb0d.svg',
    'https://www.codeready.cn/social-media-icons.html': 'assets/site-icons/ca7db64aaa263d4c.svg',
    'https://www.codeready.cn/special-symbols.html': 'assets/site-icons/1bee48e38c7fd025.png',
    'https://www.codeready.cn/svg-converter.html': 'assets/site-icons/87d5277234fbbbaa.png',
    'https://www.codeready.cn/texttoinvoice.html': 'assets/site-icons/eefb668e6d0fabd7.svg',
    'https://www.codeready.cn/white-pic.html': 'assets/site-icons/059e84c1920957bc.svg',
    'https://www.codeready.cn/whiteboard.html': 'assets/site-icons/d54f879dd96488d0.svg',
    'https://www.codeready.cn/word-counter.html': 'assets/site-icons/1a660504ac042bac.svg',
    'https://www.codeready.cn/xcopy.html': 'assets/site-icons/8ec3d8323fc61803.png',
    'https://www.codeready.cn/yi-gen-xian.html': 'assets/site-icons/41c8540136107c3f.svg',
  };
  const localIcons = typeof siteIcons === 'undefined' ? {} : siteIcons;
  // Include existing cards in the social data view without duplicating their destinations.
  const mediaGroups = {
    new_chan: 'media_cn',
    new_same: 'media_cn',
    new_kalo: 'media_tiktok',
    shop_fastmoss: 'media_tiktok',
    shop_modash: 'media_voice',
    shop_upfluence: 'media_voice',
    shop_grin: 'media_voice',
    shop_creatoriq: 'media_voice',
    shop_oxylabs: 'media_api',
    'www.qian-gua.com': 'media_cn',
    'www.feigua.cn': 'media_cn',
  };
  const sections = [
    [tr('电商平台', 'Marketplaces'), ['seller_hubs', 'local_market', 'global_market', 'ecommerce']],
    [tr('AI 工具', 'AI tools'), ['popular_ai','ai_chat','ai_search','ai_writing','ai_image','ai_video','ai_audio','agents','ai_prompts','ai_coding']],
    [tr('电商 AI 与设计', 'Product creation'), ['seller_ai','ecommerce_zone','ai_design','design_tools','assets','translate']],
    [tr('选品与数据', 'Sourcing & data'), ['sourcing','media','insights']],
    [tr('营销推广', 'Marketing'), ['marketing','overseas','partners','publicity','social','video_downloads']],
    [tr('独立站', 'Online stores'), ['website','traffic','hosting']],
    [tr('订单与客服', 'Store operations'), ['fulfillment','customer','finance']],
    [tr('知识产权与合规', 'Legal & compliance'), ['ip','compliance']],
    [tr('实用工具', 'Utilities'), ['toolbox','browser_plugins','discovery','desktop','accounts','contact']],
    [tr('办公协作', 'Office'), ['documents','drives','notes','diagrams','meetings','hiring']],
    [tr('学习与开发', 'Learning & development'), ['resources','github_repos','tech_blog','craft_apps','models','api_relay']],
  ];
  const categories = sections.flatMap(([, keys]) => keys);
  const byTopic = {
    website: {
      traffic: ['seo', 'geo', 'backlink', 'backlink_submit', 'keyword'],
      hosting: ['domain', 'server', 'network'],
      insights: ['analytics', 'cro', 'performance', 'diagnostics'],
      accounts: ['browser', 'ip-proxy'],
      contact: ['phone', 'sms', 'public_sms', 'aliases', 'temp-mail', 'business_mail'],
      hiring: ['teamwork'],
      discovery: ['testdata'],
      resources: ['learning'],
      ecommerce_zone: ['content'],
    },
    marketing: {
      partners: ['creator_ads', 'affiliate', 'ugc'],
      publicity: ['profiles', 'media_pr', 'press', 'guest_posts'],
    },
    ecommerce_zone: {
      assets: ['fonts', 'collections', 'stock', 'footage', 'vectors', 'mockups', 'soundtrack', 'materials'],
    },
    resources: {
      media: ['media_cn', 'media_tiktok', 'media_api', 'media_voice'],
      models: ['subscriptions', 'resource_model_community', 'resource_learning_news'],
      hiring: ['local_freelance', 'freelance', 'virtual_assistant'],
      discovery: ['websearch', 'regional', 'utility'],
      overseas: ['business_lookup'],
    },
  };
  const builders = new Set([
    'www.shoplazza.com',
    'www.shopline.com',
    'www.shopify.com',
    'woocommerce.com',
    'wordpress.org',
    'webflow.com',
    'www.wix.com',
    'www.bigcommerce.com',
  ]);
  const benchmarks = new Set([
    'livecodebench.github.io',
    'www.swebench.com',
    'arcprize.org',
    'lastexam.ai',
    'evalplus.github.io',
    'aider.chat',
    'labs.scale.com',
  ]);
  const domainTopics = {
    lookup: [
      'instantdomainsearch.com',
      'namechk.com',
      'securitytrails.com',
      'viewdns.info',
      'who.is',
      'lookup.icann.org',
      'domainr.com',
    ],
    resale: ['sedo.com', 'www.juming.com', 'www.afternic.com', 'www.domcop.com', 'park.io'],
    registries: ['www.registry.in', 'jprs.jp', 'pir.org', 'identity.digital'],
  };
  Object.assign(sub, {
    layout_tools: tr('设计辅助','Design aids'), image_tools: tr('图片处理','Image editing'),
    ai_photos: tr('主图与场景','Product photos'), ai_models: tr('模特换装','Virtual models'),
    ai_copy: tr('标题与卖点','Listing copy'), ai_clips: tr('带货视频','Product videos'),
    ai_research: tr('选品分析','Research'), ai_languages: tr('商品翻译','Translation'),
  });
  const corrections = {
    "https://cursor.com/": {
      "c": "ai_coding",
      "s": "code_generation"
    },
    "https://github.com/features/copilot": {
      "c": "ai_coding",
      "s": "code_generation"
    },
    "https://codegeex.cn/": {
      "c": "ai_coding",
      "s": "code_generation"
    },
    "https://mistral.ai/products/vibe/": {
      "c": "ai_coding",
      "s": "code_generation"
    },
    "https://www.codeready.cn/whiteboard.html": {
      "c": "diagrams",
      "s": "board"
    },
    "https://www.codeready.cn/PVAD.html": {
      "c": "design_tools",
      "s": "layout_tools"
    },
    "https://www.codeready.cn/white-pic.html": {
      "c": "design_tools",
      "s": "layout_tools"
    },
    "https://www.codeready.cn/gradient-generator.html": {
      "c": "design_tools",
      "s": "layout_tools"
    },
    "https://www.codeready.cn/social-media-icons.html": {
      "c": "design_tools",
      "s": "layout_tools"
    },
    "https://www.codeready.cn/ai-font-library.html": {
      "c": "design_tools",
      "s": "layout_tools"
    },
    "https://www.codeready.cn/image-resizer.html": {
      "c": "design_tools",
      "s": "image_tools"
    },
    "https://www.codeready.cn/svg-converter.html": {
      "c": "design_tools",
      "s": "image_tools"
    },
    "https://tinypng.com/": {
      "c": "design_tools",
      "s": "image_tools"
    },
    "https://squoosh.app/": {
      "c": "design_tools",
      "s": "image_tools"
    },
    "https://www.photopea.com/": {
      "c": "design_tools",
      "s": "image_tools"
    },
    "https://www.iloveimg.com/remove-background": {
      "c": "design_tools",
      "s": "image_tools"
    },
    "https://www.remove.bg/": {
      "c": "design_tools",
      "s": "image_tools"
    },
    "https://www.canva.com/": {
      "c": "design_tools",
      "s": "image_tools"
    },
    "https://www.codeready.cn/texttoinvoice.html": {
      "c": "ai_audio",
      "s": "tts"
    },
    "https://www.codeready.cn/invoice.html": {
      "c": "desktop",
      "s": "creative_tools"
    },
    "https://www.codeready.cn/converter.html": {
      "c": "desktop",
      "s": "creative_tools"
    },
    "https://www.codeready.cn/calculator.html": {
      "c": "desktop",
      "s": "creative_tools"
    },
    "https://www.codeready.cn/health-calculator.html": {
      "c": "desktop",
      "s": "creative_tools"
    },
    "https://www.codeready.cn/word-counter.html": {
      "c": "desktop",
      "s": "creative_tools"
    },
    "https://www.codeready.cn/markdown-converter.html": {
      "c": "desktop",
      "s": "creative_tools"
    },
    "https://www.codeready.cn/special-symbols.html": {
      "c": "desktop",
      "s": "creative_tools"
    },
    "https://www.vecteezy.com/background-removal": {
      "c": "assets",
      "s": "stock"
    }
  };
  function classify(c, item, host) {
    if (corrections[item.url]) return corrections[item.url];
    const s = (item.subcategory || '').split('/').pop();
    if (c === 'ecommerce' && builders.has(host)) return { c: 'website', s: 'site_builder' };
    if (c === 'resources' && s === 'resource_social_data')
      return { c: 'media', s: mediaGroups[item.id] || mediaGroups[host] || 'media_api' };
    if (c === 'resources' && s === 'resource_product_research') {
      if (benchmarks.has(host) || item.url.includes('/idavidrein/gpqa'))
        return { c: 'models', s: 'benchmarks' };
      if (['www.similarweb.com', 'www.crunchbase.com', 'explodingtopics.com'].includes(host))
        return { c: 'sourcing', s: 'trends' };
    }
    if (c === 'website' && s === 'domain') {
      if (host === 'transparencyreport.google.com') return { c: 'insights', s: 'diagnostics' };
      return {
        c: 'hosting',
        s: Object.keys(domainTopics).find((key) => domainTopics[key].includes(host)) || 'registration',
      };
    }
    if (c === 'video_downloads' && !s) return { c, s: 'misc_download' };
    const target = Object.entries(byTopic[c] || {}).find(([, topics]) => topics.includes(s));
    return { c: target?.[0] || c, s };
  }
  const data = Object.entries(catalog)
    .flatMap(([c, items]) =>
      items
        .filter((item) => allowedURL(item.url))
        .map((item) => {
          const n = item.title || item.name;
          const key =
            sellerLogos[item.id] ||
            (item.url === 'https://sellercentral.amazon.com/' ? 'amazon' : brandIcons[n]) ||
            n.toLowerCase();
          const host = new URL(item.url).hostname;
          const icon =
            productIcons[item.url] ||
            productIcons[host] ||
            (localIcons[host] && 'assets/site-icons/' + localIcons[host]);
          const l =
            host === 'github.com' && key !== 'githubcopilot'
              ? 'github'
              : Object.hasOwn(logos, key)
                ? key
                : '';
          return {
            ...classify(c, item, host),
            n,
            u: item.url,
            d: item.description || '',
            t: item.tags || [],
            icon,
            l,
            item,
          };
        }),
    )
    .map((item, id) => ({ ...item, id }));

  function unique(arr) {
    const seen = new Set();
    return arr.filter((item) => {
      if (!item || seen.has(item.u)) return false;
      seen.add(item.u);
      return true;
    });
  }
  const latestDate = data.reduce((date, a) => (a.item.added > date ? a.item.added : date), '');
  // Reuse canonical cards across workflows, while keeping a single URL in All.
  const related = {
    ecommerce_zone: { 'https://squoosh.app/': 'product_photo', 'https://www.remove.bg/': 'product_photo' },
    ai_video: { 'https://jimeng.jianying.com/ai-tool/home/': 'text_to_video' },
    media: { 'https://sycm.taobao.com/':'media_cn', 'https://compass.jinritemai.com/':'media_cn',
      'https://www.fastmoss.com/':'media_tiktok' },
    agents: {
      'https://claude.com/product/cowork': 'global_agents',
      'https://manus.im/': 'global_agents',
      'https://www.coze.com/': 'agent_build',
      'https://openclaw.ai/': 'agent_build',
    },
    documents: { 'https://www.feishu.cn/product/base': 'tables' },
    diagrams: { 'https://www.figma.com/figjam/': 'board' },
    translate: {
      'https://www.deepl.com/': 'text_translate',
      'https://www.deepl.com/write': 'localization',
      'https://www.grammarly.com/': 'localization',
      'https://chatgpt.com/': 'localization',
      'https://claude.ai/': 'localization',
      'https://www.qianwen.com/': 'localization',
      'https://kimi.com/': 'localization',
    },
    meetings: { 'https://www.iflyrec.com/': 'transcript' },
  };
  // Curated order. URL keys stay valid when the source arrays are reordered.
  const destinations = {
    "canva": "https://www.canva.com/",
    "remove": "https://www.remove.bg/",
    "translate": "https://translate.google.com/",
    "patentstar": "https://www.patentstar.com.cn/",
    "cponline": "https://cponline.cnipa.gov.cn/",
    "sbj": "https://sbj.cnipa.gov.cn/trademark-query",
    "trademark_apply": "https://sbj.cnipa.gov.cn/trademark-apply",
    "patents": "https://patents.google.com/",
    "tmsearch": "https://tmsearch.uspto.gov/search/",
    "work": "https://work.1688.com/",
    "myseller": "https://myseller.taobao.com/",
    "mms": "https://mms.pinduoduo.com/",
    "shop": "https://shop.jd.com/",
    "fxg": "https://fxg.jinritemai.com/",
    "ark": "https://ark.xiaohongshu.com/",
    "channels": "https://channels.weixin.qq.com/shop/",
    "s": "https://s.kwaixiaodian.com/",
    "seller": "https://seller.alibaba.com/",
    "sellercentral": "https://sellercentral.amazon.com/",
    "aliexpress": "https://seller.aliexpress.com/",
    "shopee": "https://seller.shopee.cn/",
    "ebay": "https://www.ebay.com/sellercenter",
    "seller_us": "https://seller-us.tiktok.com/",
    "temu": "https://seller.temu.com/",
    "yiwugo": "https://www.yiwugo.com/",
    "sycm": "https://sycm.taobao.com/",
    "compass": "https://compass.jinritemai.com/",
    "fastmoss": "https://www.fastmoss.com/",
    "wholesale1688": "https://www.1688.com/",
    "alibaba": "https://www.alibaba.com/",
    "trends": "https://trends.google.com/trends/?geo=US",
    "keepa": "https://keepa.com/",
    "similarweb": "https://www.similarweb.com/corp/",
    "helium10": "https://www.helium10.com/",
    "sellersprite": "https://www.sellersprite.com/cn/",
    "junglescout": "https://www.junglescout.com/",
    "adstransparency": "https://adstransparency.google.com/",
    "library": "https://library.tiktok.com/ads",
    "facebook": "https://www.facebook.com/ads/library/",
    "track17": "https://www.17track.net/zh-cn",
    "kuaidi100": "https://www.kuaidi100.com/",
    "codeready": "https://www.codeready.cn/delivery-note.html",
    "certificate": "https://www.codeready.cn/certificate.html",
    "calculator": "https://www.codeready.cn/calculator.html",
    "dianxiaomi": "https://www.dianxiaomi.com/",
    "lingxing": "https://www.lingxing.com/",
    "amazonfees": "https://sellercentral.amazon.com/revcalpublic?lang=en_US",
    "xe": "https://www.xe.com/currencyconverter/",
    "lianlianglobal": "https://www.lianlianglobal.com/",
    "paypal": "https://www.paypal.com/business",
    "chanmama": "https://www.chanmama.com/",
    "kalodata": "https://www.kalodata.com/",
    "kaogujia": "https://www.kaogujia.com/home",
    "newrank": "https://www.newrank.cn/",
    "feigua": "https://www.feigua.cn/",
    "kf": "https://kf.weixin.qq.com/",
    "wecom": "https://work.weixin.qq.com/",
    "whatsappbusiness": "https://whatsappbusiness.com/",
    "apps": "https://apps.shopify.com/inbox",
    "shoplazza": "https://www.shoplazza.com/",
    "shopline": "https://www.shopline.com/",
    "shopify": "https://www.shopify.com/",
    "woocommerce": "https://woocommerce.com/",
    "wordpress": "https://wordpress.org/",
    "tiktok": "https://www.tiktok.com/",
    "douyin": "https://www.douyin.com/",
    "xiaohongshu": "https://www.xiaohongshu.com/",
    "search": "https://search.google.com/search-console",
    "chatgpt": "https://chatgpt.com/",
    "claude": "https://claude.ai/",
    "gemini": "https://gemini.google.com/",
    "deepseek": "https://www.deepseek.com/",
    "kimi": "https://kimi.com/",
    "qianwen": "https://www.qianwen.com/",
    "hunyuan": "https://hunyuan.tencent.com/",
    "grok": "https://grok.com/",
    "perplexity": "https://www.perplexity.ai/",
    "cursor": "https://cursor.com/",
    "manus": "https://manus.im/",
    "github": "https://github.com/features/copilot",
    "wordcount": "https://www.codeready.cn/word-counter.html",
    "markdown": "https://www.codeready.cn/markdown-converter.html",
    "dreamina": "https://dreamina.capcut.com/",
    "resize": "https://www.codeready.cn/image-resizer.html",
    "midjourney": "https://www.midjourney.com/",
    "bfl": "https://bfl.ai/",
    "ideogram": "https://ideogram.ai/",
    "firefly": "https://firefly.adobe.com/",
    "canvaAI": "https://www.canva.com/ai-image-generator/",
    "tinypng": "https://tinypng.com/",
    "squoosh": "https://squoosh.app/",
    "photopea": "https://www.photopea.com/",
    "iloveimg": "https://www.iloveimg.com/remove-background",
    "unsplash": "https://unsplash.com/",
    "freepik": "https://www.freepik.com/",
    "botika": "https://botika.com/",
    "photoroom": "https://www.photoroom.com/",
    "weshop": "https://www.weshop.ai/",
    "flair": "https://flair.ai/",
    "pebblely": "https://pebblely.com/",
    "copy": "https://www.copy.ai/",
    "deepl": "https://www.deepl.com/",
    "doubao": "https://www.doubao.com/",
    "jimeng": "https://jimeng.jianying.com/ai-tool/home/",
    "gaoding": "https://www.gaoding.art/creation",
    "chuangkit": "https://www.chuangkit.com/",
    "gaodingDesign": "https://www.gaoding.com/",
    "figma": "https://www.figma.com/ai",
    "designkit": "https://www.designkit.cn/",
    "flow": "https://flow.google.com/about",
    "creatify": "https://creatify.ai/",
    "kling": "https://kling.ai/",
    "app": "https://app.runwayml.com/",
    "hailuoai": "https://hailuoai.com/",
    "vidu": "https://www.vidu.com/",
    "heygen": "https://www.heygen.com/",
    "elevenlabs": "https://elevenlabs.io/dubbing-studio",
    "elevenlabsVoice": "https://elevenlabs.io/",
    "claudeCode": "https://claude.com/product/claude-code",
    "codex": "https://chatgpt.com/codex",
    "n8n": "https://n8n.io/",
    "dify": "https://dify.ai/",
    "coze": "https://www.coze.com/",
    "felo": "https://felo.ai/",
    "metaso": "https://metaso.cn/",
    "ahrefs": "https://ahrefs.com/",
    "analytics": "https://analytics.google.com/",
    "globalTrends": "https://trends.google.com/",
    "semrush": "https://www.semrush.com/"
  };
  const priorities = {
    seller_hubs: 'myseller work mms fxg shop ark sellercentral seller_us temu seller aliexpress shopee channels s ebay',
    sourcing: 'wholesale1688 sellersprite trends keepa yiwugo alibaba sycm compass helium10 fastmoss junglescout similarweb',
    ai_chat: 'chatgpt doubao deepseek gemini claude kimi qianwen hunyuan grok perplexity',
    ai_image: 'jimeng midjourney canvaAI firefly dreamina bfl ideogram',
    ecommerce_zone: 'jimeng photoroom weshop gaoding chatgpt doubao botika deepl flair pebblely',
    ai_video: 'jimeng kling app hailuoai flow creatify heygen vidu',
    ai_coding: 'cursor codex claudeCode github n8n dify coze',
    ai_design: 'gaodingDesign designkit chuangkit figma',
    ai_audio: 'elevenlabsVoice elevenlabs',
    ai_search: 'perplexity metaso felo',
    design_tools: 'canva remove tinypng iloveimg squoosh photopea',
    website: 'shopify wordpress woocommerce shoplazza shopline',
    traffic: 'search analytics ahrefs semrush globalTrends',
    marketing: 'facebook library adstransparency',
    media: 'sycm compass chanmama fastmoss kalodata feigua newrank kaogujia',
    fulfillment: 'dianxiaomi lingxing kuaidi100 track17',
    finance: 'paypal lianlianglobal amazonfees xe',
    ip: 'patents sbj patentstar tmsearch cponline trademark_apply',
    customer: 'kf wecom whatsappbusiness apps',
    assets: 'freepik unsplash',
    translate: 'translate deepl chatgpt',
    social: 'douyin xiaohongshu tiktok',
  };
  const channels = {
    hot: 'wholesale1688 myseller mms fxg shop sellercentral seller_us ark chatgpt doubao deepseek gemini jimeng canva sellersprite translate',
    local_market: 'myseller work mms fxg shop ark channels s wholesale1688 sycm compass chanmama jimeng gaodingDesign kf kuaidi100',
    global_market: 'sellercentral seller_us temu shopee aliexpress seller ebay shopify sellersprite keepa fastmoss kalodata deepl track17 dianxiaomi paypal',
    popular_ai: 'chatgpt doubao deepseek gemini claude qianwen kimi hunyuan jimeng kling midjourney perplexity coze n8n elevenlabsVoice manus',
    toolbox: 'tinypng remove iloveimg squoosh translate deepl kuaidi100 track17 xe amazonfees resize calculator codeready certificate markdown wordcount',
  };
  const tasks = {
    ai_photos: 'jimeng photoroom gaoding weshop flair pebblely',
    ai_models: 'botika',
    ai_copy: 'chatgpt doubao claude gemini copy',
    ai_clips: 'kling creatify app heygen',
    ai_research: 'sellersprite helium10 junglescout',
    ai_languages: 'deepl translate',
  };
  const byURL = new Map(data.map(a => [a.u, a]));
  const resolve = line => line.split(' ').map(key => destinations[key]);
  const selectCards = line => unique(resolve(line).map(url => byURL.get(url)));
  const catalogCache = new Map();
  function inCat(c) {
    if (catalogCache.has(c)) return catalogCache.get(c);
    const cards = collect(c);
    catalogCache.set(c, cards);
    return cards;
  }
  function collect(c) {
    if (c === 'overseas') {
      const ids = ['google_search', 'bing_search', 'yahoo_search', 'google_advanced',
        'yandex', 'naver', 'yahoo_japan', 'seznam', 'companies_house', 'wlw', 'kompass_fr'];
      const cards = new Map(data.map(a => [a.item.id, a]));
      return ids.map(id => cards.get('shop_' + id)).filter(Boolean).map(a =>
        a.item.id === 'shop_companies_house' ? { ...a, s: 'business_lookup' } : a);
    }
    if (c === 'all') return unique([...inCat('hot'), ...categories.flatMap(inCat)]);
    if (c === 'latest') return unique(data.filter(a => latestDate && a.item.added === latestDate));
    if (channels[c]) return selectCards(channels[c]);
    if (c === 'seller_ai') return Object.entries(tasks).flatMap(([s, line]) =>
      selectCards(line).map(a => ({ ...a, s })));
    const primary = data.filter(a => a.c === c);
    const shared = data.flatMap(a => {
      const s = related[c]?.[a.u] || (c === 'media' && mediaGroups[a.item.id]);
      return s ? [{ ...a, s }] : [];
    });
    const cards = unique([...primary, ...shared]);
    if (!priorities[c]) return cards;
    const order = new Map(resolve(priorities[c]).map((url, index) => [url, index]));
    return cards.sort((a,b) => (order.get(a.u) ?? Infinity) - (order.get(b.u) ?? Infinity));
  }
  function read(k, f) {
    if (building) return f;
    try {
      return JSON.parse(localStorage.getItem('ai365-' + k)) ?? f;
    } catch {
      return f;
    }
  }
  function write(k, v) {
    try {
      localStorage.setItem('ai365-' + k, JSON.stringify(v));
    } catch {}
  }
  // Only migrate bookmarks when there is a corresponding product or its successor.
  const movedURLs = {
    'https://github.com/nexu-io/openmotion/tree/legacy': 'https://github.com/nexu-io/openmotion',
    'https://afilias.info/': 'https://identity.digital/',
    'https://donuts.domains/': 'https://identity.digital/',
    'https://tongyi.aliyun.com/xingchen': 'https://tongyi.aliyun.com/character/',
    'https://www.topazlabs.com/topaz-photo-ai': 'https://www.topazlabs.com/topaz-photo',
    'https://mokker.ai/': 'https://soona.co/mokker',
    'https://www.topazlabs.com/topaz-video-ai': 'https://www.topazlabs.com/topaz-video',
    'https://www.codiga.io/': 'https://docs.datadoghq.com/security/code_security/static_analysis/',
    'https://microsoft.github.io/autogen/stable/':
      'https://learn.microsoft.com/en-us/agent-framework/overview/',
    'https://tiangong.kunlun.com/image': 'https://www.tiangong.cn/',
  };
  function savedURLs(key) {
    const saved = read(key, []);
    if (!Array.isArray(saved)) return [];
    return [...new Set(saved.map((url) => movedURLs[url] || url))];
  }
  let fav = savedURLs('fav'),
    historyIds = savedURLs('recent'),
    dark = read('dark', false),
    list = read('list', false),
    route = 'home',
    filter = '',
    limit = 32,
    channel = read('channel', 'hot'),
    toastTimer;
  function notify(t) {
    $('#toast').textContent = t;
    $('#toast').hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($('#toast').hidden = true), 1700);
  }
  const topKeys = {
    home: tr('首页', 'Home'), local_market: cats.local_market[0], global_market: cats.global_market[0],
    popular_ai: tr('AI 工具','AI tools'), seller_ai: cats.seller_ai[0], website: tr('独立站','Stores'),
    marketing: tr('营销推广','Marketing'), toolbox: tr('工具箱','Toolkit'),
  };
  const top = Object.entries(topKeys)
    .map(
      ([k, n]) =>
        routeLink(k) +
        n +
        '</a>',
    )
    .join('');
  function navLink(k) {
    return (
      routeLink(k) +
      ic(cats[k][1]) +
      esc(cats[k][0]) +
      (k === 'latest' ? '<small>' + inCat(k).length + '</small>' : '') +
      '</a>'
    );
  }
  const sidebarLinks = (activeKey) =>
    ['home', 'all', 'recent', 'latest'].map(navLink).join('') +
    sections
      .map(
        ([label, keys]) =>
          '<details name="seller-navigation"' +
          (keys.includes(activeKey) ? ' open' : '') +
          '><summary>' +
          esc(label) +
          ic('down') +
          '</summary>' +
          keys.map(navLink).join('') +
          '</details>',
      )
      .join('');
  function extras(item) {
    const links = [
      ...(item.downloads || []),
      { label: tr('文档', 'Docs'), url: item.docs },
      { label: tr('安装', 'Install'), url: item.install },
    ];
    const linksHtml = links
      .filter((link) => allowedURL(link.url))
      .map(
        (link) =>
          '<a href="' +
          esc(link.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(link.label) +
          '</a>',
      )
      .join('');
    return linksHtml ? '<div class="links">' + linksHtml + '</div>' : '';
  }
  const sellerText = {
    'https://www.1688.com/': tr('找源头工厂，比较批发报价', 'Compare wholesale suppliers'),
    'https://sellercentral.amazon.com/': tr('管理美国站订单与库存', 'Manage US orders and stock'),
    'https://keepa.com/': tr('跟踪亚马逊商品价格变化', 'Track Amazon price history'),
    'https://www.alibaba.com/': tr('搜索外贸供应商和产品', 'Find export suppliers'),
    'https://www.dianxiaomi.com/': tr('集中处理多平台订单', 'Process orders across stores'),
    'https://www.lingxing.com/': tr('管理库存与跨境订单', 'Manage stock and orders'),
    'https://www.deepl.com/': tr('翻译商品标题和详情', 'Translate product listings'),
  };
  function cardName({ u, n }) {
    return u === 'https://sellercentral.amazon.com/' ? tr('亚马逊美国站', 'Amazon US Seller') : names[n] || n;
  }
  function card(a) {
    const { c, n, u, d, s, l, id } = a,
      saved = fav.includes(u),
      name = cardName(a),
      kind = c === 'ecommerce_zone' ? sub[s] || cats[c][0] : briefs[n]?.[0] || sub[s] || cats[c][0],
      blurb = sellerText[u] || briefs[n]?.[1] || d;
    const glyph =
      {
        patent_search: 'search',
        patent_apply: 'file',
        mark_search: 'seal',
        mark_apply: 'stamp',
        design_search: 'design',
        design_apply: 'pen',
        profit: 'calc',
      }[s] || cats[c][1];
    const src = a.icon || logos[l];
    const logoClass = a.icon ? 'ico-site' : l;
    const logo = src
      ? '<span class="logo ' + esc(logoClass) + '"><img loading="lazy" alt="" src="' + esc(src) + '"></span>'
      : a.item.id
        ? '<span class="logo task-icon ' + s + '">' + ic(glyph) + '</span>'
        : '<span class="logo" style="background:hsl(' +
          ((n.charCodeAt(0) * 43 + n.length * 21) % 340) +
          ' 86% 93%);color:hsl(' +
          ((n.charCodeAt(0) * 43 + n.length * 21) % 340) +
          ' 65% 36%)">' +
          esc(n[0].toUpperCase()) +
          '</span>';
    const payList = a.item?.pay || [];
    const pay = payList.length
      ? '<em class="pay-mark">' +
        tr('支持', '') +
        payList
          .map((p) => ({ alipay: tr('支付宝', 'Alipay'), wechat: tr('微信支付', 'WeChat Pay') })[p] || p)
          .join(' / ') +
        '</em>'
      : '';
    return (
      '<article class="card"><a class="entry" href="' +
      esc(u) +
      '" target="_blank" rel="noopener noreferrer" data-id="' +
      id +
      '" title="' +
      esc(n + ' · ' + d) +
      '">' +
      logo +
      '<span class="info"><strong>' +
      esc(name) +
      '</strong><span>' +
      esc(kind) +
      '</span>' +
      pay +
      '</span><span class="desc">' +
      esc(blurb) +
      '</span></a><button class="star ' +
      (saved ? 'saved' : '') +
      '" data-save="' +
      id +
      '" aria-label="' +
      (saved ? tr('取消收藏', 'Unsave ') : tr('收藏', 'Save ')) +
      esc(name) +
      '" aria-pressed="' +
      saved +
      '">' +
      ic('star') +
      '</button>' +
      extras(a.item) +
      '</article>'
    );
  }
  function sw() {
    return (
      '<div class="switch"><button data-view="grid" aria-label="' +
      tr('网格视图', 'Grid view') +
      '" class="' +
      (!list ? 'on' : '') +
      '">' +
      ic('grid') +
      '</button><button data-view="list" aria-label="' +
      tr('列表视图', 'List view') +
      '" class="' +
      (list ? 'on' : '') +
      '">' +
      ic('list') +
      '</button></div>'
    );
  }
  const grid = (arr) => '<div class="grid">' + arr.filter(Boolean).map(card).join('') + '</div>';
  const title = (i, t, count) =>
    '<h2 class="title">' +
    ic(i) +
    esc(t) +
    (count === undefined ? '' : '<small>' + count + '</small>') +
    '</h2>';
  function categoryPicker(keys) {
    const option = (k, label) =>
      '<option value="' + esc(k) + '" ' + (k === filter ? 'selected' : '') + '>' + esc(label) + '</option>';
    return (
      '<label class="category-picker">' +
      ic('grid') +
      tr('按分类筛选', 'Filter by category') +
      '<select id="category-filter">' +
      option('', tr('全部分类', 'All categories')) +
      sections
        .map(([name, list]) => {
          const matches = list.filter((k) => keys.includes(k));
          return matches.length
            ? '<optgroup label="' +
                esc(name) +
                '">' +
                matches.map((k) => option(k, cats[k][0])).join('') +
                '</optgroup>'
            : '';
        })
        .join('') +
      '</select></label>'
    );
  }
  const tabs = (keys, full = false) =>
    '<div class="tabs ' +
    (full ? 'full' : '') +
    '">' +
    ['', ...keys]
      .map(
        (k) =>
          '<button data-filter="' +
          esc(k) +
          '" class="' +
          (k === filter ? 'on' : '') +
          '">' +
          esc(k ? cats[k]?.[0] || sub[k] || k : full ? tr('全部', 'All') : tr('精选', 'Picks')) +
          '</button>',
      )
      .join('') +
    '</div>';
  function block(c, arr, tab = '') {
    return (
      '<section class="section"><div class="heading">' +
      title(cats[c][1], cats[c][0]) +
      tab +
      '<div class="tools"><a aria-label="' + esc(tr('查看全部', 'View all ') + cats[c][0]) + '" href="' +
      href(c) +
      '" class="secondary">' +
      tr('查看全部', 'View all') +
      '' +
      ic('right') +
      '</a></div></div>' +
      grid(arr) +
      '</section>'
    );
  }
  const channelLabels = {
    hot: tr('综合热门','Top picks'), local_market: cats.local_market[0],
    global_market: cats.global_market[0], popular_ai: cats.popular_ai[0], saved: cats.saved[0],
  };
  if (!Object.hasOwn(channelLabels, channel)) channel = 'hot';
  function home() {
    const featured = channel === 'saved' ? unique(fav.map(u => byURL.get(u))).slice(0,16) : inCat(channel);
    const controls = Object.entries(channelLabels).map(([key,label]) =>
      '<button data-channel="' + key + '" aria-pressed="' + (key === channel) + '">' + label + '</button>').join('');
    const seen = new Set(featured.map(a => a.u));
    const rows = ['popular_ai','seller_hubs','seller_ai','sourcing','media','design_tools','marketing',
      'website','traffic','fulfillment','ip','customer','latest'];
    return '<section class="section featured"><div class="heading">' +
      title('spark', tr('卖家常用','Seller essentials')) + '<div class="tools">' + sw() + '</div></div>' +
      '<div class="channels">' + controls + '</div>' +
      (featured.length ? grid(featured) : '<p class="note">' + tr('点击下方卡片的星标，把工具加入常用收藏。','Use the star on a card to save tools here.') + '</p>') +
      '</section>' + rows.map(c => {
        const count = ['popular_ai','seller_hubs','seller_ai','sourcing','media'].includes(c) ? 8 : 4;
        const pool = inCat(c).filter(a => !seen.has(a.u));
        // Avoid filling the home page with regional logins for the same marketplace.
        const cards = (c === 'seller_hubs' ? pool.filter(a => resolve(priorities.seller_hubs).includes(a.u)) : pool).slice(0,count);
        cards.forEach(a => seen.add(a.u));
        return cards.length ? block(c, cards) : '';
      }).join('') + '<a href="' + href('all') + '" class="more">' + tr('浏览全部工具','Browse all tools') + ic('right') + '</a>';
  }
  const normalize = (t) => t.toLowerCase().replace(/[\s·.\-_/]+/g, '');
  function search(q) {
    const key = normalize(q);
    if (!key) return [];
    const intent = [
      [/去掉背景|去掉图片背景|抠图|去背景|白底图|removebackground/, 'remove photoroom canva'],
      [/做主图|淘宝主图|商品主图|做商品图|商品图|productphotos/, tasks.ai_photos],
      [/找工厂|找厂家|找货源|找.*(?:厂家|工厂)|sourcing/, priorities.sourcing],
      [/写标题|写.*标题|商品卖点|商品文案|listingcopy/, tasks.ai_copy],
      [/做视频|带货视频|productvideo/, tasks.ai_clips],
      [/查竞品|竞争对手销量|竞品分析/, priorities.media + ' ' + tasks.ai_research],
    ].find(([pattern]) => pattern.test(key));
    const preferred = intent ? resolve(intent[1]) : [];
    const alias = {
      云盘: 'drives',
      网盘: 'drives',
      云笔记: 'notes',
      笔记: 'notes',
      翻译: 'translate',
      办公: 'agents',
      白板: 'diagrams',
      多维表格: 'tables',
      会议: 'meetings',
      ai办公: 'agents',
      ai办公助手: 'agents',
      云笔记与知识库: 'notes',
      办公助手: 'agents',
      translation: 'translate',
      socialdata: 'media',
      云文档: 'documents',
      文档协作: 'documents',
      思维导图: 'flow',
      字幕: 'transcript',
      建站: 'website',
      独立站: 'website',
      站长工具: 'backlink_submit',
      素材: 'assets',
      素材库: 'assets',
      外包: 'hiring',
      电商教程: 'tutorials',
      社媒数据: 'media',
      联盟: 'affiliate',
      邮件: 'contact',
      邮箱: 'contact',
      代理: 'ip-proxy',
      域名: 'hosting',
      红人: 'creator_ads',
      独立站与seo: 'website',
      广告投放: 'marketing',
      客服: 'customer',
      复购: 'retention',
      商品评价: 'reviews',
      新增: 'latest',
      退换货: 'support',
      达人合作: 'creator_ads',
      查专利: 'patent_search',
      查询专利: 'patent_search',
      专利检索: 'patent_search',
      注册专利: 'patent_apply',
      专利注册: 'patent_apply',
      申请专利: 'patent_apply',
      查商标: 'mark_search',
      注册商标: 'mark_apply',
      货源: 'wholesale',
      找货源: 'wholesale',
      采购: 'wholesale',
      利润计算: 'profit',
      快递查询: 'tracking',
      订单: 'fulfillment',
      知识产权: 'ip',
      patentsearch: 'patent_search',
      patentfiling: 'patent_apply',
      trademarks: 'mark_search',
      sourcing: 'wholesale',
      profit: 'profit',
      aiart: 'ai_image',
      aivideo: 'ai_video',
      removebackground: 'product_photo',
      ai绘画: 'ai_image',
      视频生成: 'ai_video',
      商品抠图: 'product_photo',
      ai写作: 'ai_writing',
      ai对话: 'ai_chat',
      电商: 'ecommerce_zone',
      视频下载: 'video_downloads',
      技能: 'github_repos',
      skills: 'github_repos',
    }[key];
    const matchingURLs = new Set(categories.includes(alias) ? inCat(alias).map((a) => a.u) : []);
    if (!preferred.length) preferred.push(...Array.from(matchingURLs).slice(0, 16));
    return unique(
      data
        .map((a) => {
          const index = preferred.indexOf(a.u);
          if (index >= 0) return { a, score: 100 - index };
          let title = normalize(a.n + (names[a.n] || '')),
            score = title.includes(key)
              ? 5
              : alias &&
                  (matchingURLs.has(a.u) ||
                    a.c === alias ||
                    a.s === alias ||
                    (alias === 'latest' && a.item.added === latestDate))
                ? 4
                : normalize([a.t, cats[a.c][0], sub[a.s], briefs[a.n], a.d, a.u].join(' ')).includes(key)
                  ? 1
                  : 0;
          return { a, score };
        })
        .filter((r) => r.score)
        .sort((x, y) => y.score - x.score)
        .map((r) => r.a),
    );
  }
  function render() {
    content.classList.toggle('list', list);
    $('.cover').classList.toggle('compact', route !== 'home');
    form.classList.toggle('has', !!field.value);
    for (const a of $$('[data-route]')) a.classList.toggle('on', a.dataset.route === route);
    for (const el of $$('[data-page-only]')) el.hidden = route !== page;
    if (useStaticMarkup && page === route && !fav.length && !list &&
        (route !== 'home' || channel === 'hot')) {
      useStaticMarkup = false;
      return;
    }
    useStaticMarkup = false;
    content.innerHTML = listing();
  }
  function listing() {
    if (route === 'home') return home();
    const favs = route === 'saved',
      recent = route === 'recent',
      results = route === 'results';
    let arr =
      favs || recent
        ? (favs ? fav : historyIds).map((u) => data.find((a) => a.u === u)).filter(Boolean)
        : results
          ? search(field.value)
          : inCat(route);
    const grouped = Object.hasOwn(channels, route) || route === 'all' || route === 'latest' || results || favs || recent;
    const groups =
      route === 'all' ? categories : [...new Set(arr.map((a) => (grouped ? a.c : a.s)))].filter(Boolean);
    if (filter) arr = route === 'all' ? inCat(filter) : arr.filter((a) => filter === (grouped ? a.c : a.s));
    const localTools = route === 'toolbox' ? calculatorCards('') :
      results && !filter ? calculatorCards(field.value) : '';
    const empty = favs
      ? tr('点击工具卡片右上角的星标，就能收藏常用工具。', 'Select the star on a tool to save it here.')
      : recent
        ? tr('打开过的工具会显示在这里。', 'Tools you open will appear here.')
        : tr('没有找到匹配的工具，请试试其他关键词。', 'No matching tools. Try another search.');
    const note =
      route === 'latest'
        ? '<p class="note">' + tr('收录日期 ', 'Added ') + esc(latestDate) + '</p>'
        : route === 'ip'
          ? '<p class="note">' +
            tr(
              '先按销售地检索，再到对应机构办理。部分入口需登录，检索结果不能单独判定是否侵权。',
              'Search the market where you sell. Some services require sign-in. Search results alone do not establish freedom to operate.',
            ) +
            '</p>'
          : route === 'craft_apps'
            ? '<p class="note"><a target="_blank" rel="noopener noreferrer" href="https://www.scys.ai/insights/craft-apps-chinese-directory/">' +
              tr('Craft 软件中文导航', 'Craft directory (Chinese)') +
              ' ↗</a></p>'
            : route === 'github_repos'
              ? '<p class="note">' +
                tr('部分技能参考', 'Selected skills based on') +
                ' <a target="_blank" rel="noopener noreferrer" href="https://www.skills.sh/">Skills.sh</a> ' +
                tr('公开安装量，按用途分类。', 'public install counts, grouped by use case.') +
                '</p>'
              : '';
    const clear =
      recent && arr.length
        ? '<button class="secondary" id="wipe">' + tr('清空记录', 'Clear history') + '</button>'
        : '';
    return (
      '<section class="section"><div class="heading">' +
      title(cats[route][1], cats[route][0], arr.length + (localTools.match(/<a href=/g) || []).length) +
      '<div class="tools">' +
      clear +
      sw() +
      '</div></div>' +
      localTools +
      note +
      (grouped && groups.length > 10 ? categoryPicker(groups) : groups.length > 1 ? tabs(groups, true) : '') +
      (arr.length
        ? grid(arr.slice(0, limit))
        : localTools ? '' : '<div class="empty">' +
          empty +
          '<br><a href="' + href('home') + '">' +
          tr('返回首页', 'Back home') +
          '</a></div>') +
      (arr.length > limit
        ? '<button class="more" id="more">' + tr('加载更多', 'Load more') + '' + ic('down') + '</button>'
        : '') +
      '</section>'
    );
  }

  function calculatorCards(query) {
    const items = [
      ['seller-profit-calculator', tr('亚马逊利润计算器','Amazon profit calculator'),
        tr('比较 FBA 与自发货，反推售价与广告保本线','Compare FBA and FBM, target prices and break-even ads'),
        'amazon 亚马逊 利润计算 定价 保本 acos roas profit pricing'],
      ['country-codes', tr('国际电话区号查询','International calling codes'),tr('按国家或号码前缀反查','Search by name or prefix'),'电话 区号 国家 calling code phone'],
      ['unit-converter',tr('跨境电商单位换算器','Shipping unit converter'),tr('尺寸、重量、面积、体积、温度','Length, mass, area, volume, temperature'),'厘米 英寸 磅 千克 换算 cm inch lb kg'],
      ['postal-codes',tr('全球邮政编码查询','Postal code lookup'),tr('按邮编查城市与州省','Find a city and region'),'邮编 邮政编码 ZIP code'],
      ['random-us-address-generator',tr('美国随机地址生成器','Random US Address Generator'),
        tr('生成测试面单，批量导出 CSV 或 JSON','Generate checkout samples and export CSV or JSON'),
        '美国地址生成器 随机美国地址 邮编 测试地址 美国随机地址生成器 random us address generator fake address zip code'],
      ['us-address',tr('美国地址填写及示例','US address examples'),tr('整理收件信息，复制地址','Format and copy shipping addresses'),'美国地址 american address example'],
      ['world-time',tr('世界时间与时差计算器','World clock'),tr('按日期对比城市时间','Compare dates across time zones'),'时区 时间 时差 timezone time difference'],
      ...['linkfox','pagepilot','sorftime','lingxing','canva','pixian'].map((slug,i)=>[slug,['LinkFox','PagePilot','Sorftime',tr('领星 ERP','Lingxing ERP'),'Canva','Pixian'][i],tr('查看操作示例与工具详解','View guide and worked example'),slug+' ai']),
      ['volumetric-weight-calculator', tr('跨境物流体积重计算器','Volumetric weight calculator'),
        tr('比较实重和体积重，估算计费重量','Compare actual and dimensional shipping weight'),
        '物流 体积重 计费重量 volumetric dimensional weight'],
    ].filter(([,name,,tags]) => !query || normalize(name + ' ' + tags).includes(normalize(query)));
    if (!items.length) return '';
    return '<div class="calc-cards">' + items.map(([slug, name, desc]) => {
      const file = !building && location.protocol === 'file:';
      const url = (file ? '' : '/') + (en ? 'en-' : '') + slug + (file ? '.html' : '');
      return '<a href="' + url + '">' + ic('calc') + '<span><strong>' + name +
        '</strong><small>' + desc + '</small></span>' + ic('right') + '</a>';
    }).join('') + '</div>';
  }
  if (building) {
    module.exports = {
      cats, slugs, href, ic, esc, top, sidebarLinks, inCat, cardName, search,
      renderPage(key) {
        route = key;
        limit = Infinity;
        return listing();
      },
    };
    return;
  }
  const field = $('#q'),
    content = $('#content'),
    root = document.documentElement,
    select = $('select'),
    form = $('form');
  function theme() {
    root.classList.toggle('dark', dark);
    $('#theme').innerHTML = ic(dark ? 'sun' : 'moon');
  }
  theme();
  $('#theme').onclick = () => {
    dark = !dark;
    theme();
    write('dark', dark);
  };
  const languageLink = $('#language');
  languageLink.addEventListener('click', () => {
    try {
      localStorage.setItem('preferredLanguage', en ? 'zh' : 'en');
    } catch {}
  });
  const closeMenu = () => document.body.classList.remove('draw');
  matchMedia('(max-width:1000px)').addEventListener('change', closeMenu);
  // Native named details provide keyboard and screen reader behavior. Older
  // browsers still need to close siblings on both user and route changes.
  const sidebar = $('aside');
  function closeOtherGroups(group) {
    for (const other of sidebar.querySelectorAll('details[open]')) {
      if (other !== group) other.open = false;
    }
  }
  sidebar.addEventListener('toggle', (event) => {
    const group = event.target;
    if (!group.matches('details[open]')) return;
    closeOtherGroups(group);
    // Collapsing a long list above the new group can move it out of view.
    const title = group.querySelector('summary');
    const top = title.getBoundingClientRect().top - sidebar.getBoundingClientRect().top;
    // On a deep link keep the current child visible even on short screens.
    const current = group.querySelector('a.on');
    if (current && current.offsetTop + current.offsetHeight > title.offsetTop + sidebar.clientHeight) return;
    const preview = Math.min(group.offsetHeight, title.offsetHeight + 84);
    if (top < 0 || top + preview > sidebar.clientHeight) {
      sidebar.scrollTop += top - 12;
    }
  }, true);
  function revealCategory() {
    const current = $('aside a[data-route="' + route + '"]');
    if (!current) return;
    const parent = current.closest('details');
    if (parent) {
      closeOtherGroups(parent);
      parent.open = true;
    }
    if (
      current.offsetTop < sidebar.scrollTop ||
      current.offsetTop + current.offsetHeight > sidebar.scrollTop + sidebar.clientHeight
    ) {
      sidebar.scrollTop = Math.max(0, current.offsetTop - 120);
    }
  }
  $('#menu').onclick = () => {
    document.body.classList.toggle(innerWidth <= 1000 ? 'draw' : 'fold');
    revealCategory();
  };
  $('#shade').onclick = closeMenu;

  content.addEventListener('change', (ev) => {
    if (ev.target.id !== 'category-filter') return;
    filter = ev.target.value;
    limit = 32;
    render();
    $('#category-filter')?.focus({ preventScroll: true });
  });
  function go() {
    const key = location.hash
      .slice(1)
      .replace(/-section$/, '')
      .replaceAll('-', '_');
    // Old shared hash URLs still resolve to their permanent topic pages.
    if (Object.hasOwn(slugs, key) && key !== page) {
      location.replace(href(key));
      return;
    }
    route = Object.hasOwn(cats, key) && key !== 'results' ? key : page;
    languageLink.hash = location.hash;
    revealCategory();
    filter = '';
    limit = slugs[route] ? Infinity : 32;
    field.value = '';
    closeMenu();
    render();
    scrollTo(0, 0);
  }
  window.onhashchange = go;
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a');
    if (a) {
      if (a.dataset.id) {
        const dest = data[a.dataset.id].u;
        historyIds = [dest, ...historyIds.filter((u) => u !== dest)].slice(0, 50);
        write('recent', historyIds);
      } else if (a.href === location.href) {
        ev.preventDefault();
        go();
      }
      return;
    }
    const btn = ev.target.closest('button');
    if (!btn) return;
    const t = btn.dataset;
    if (t.save !== undefined) {
      const item = data[t.save],
        saved = fav.includes(item.u);
      fav = saved ? fav.filter((u) => u !== item.u) : [item.u, ...fav];
      write('fav', fav);
      notify(saved ? tr('已取消收藏', 'Removed from favorites') : tr('已加入我的收藏', 'Saved to favorites'));
      if (route === 'saved' || (route === 'home' && channel === 'saved')) {
        filter = '';
        render();
      } else {
        for (const el of $$('[data-save]'))
          if (data[el.dataset.save].u === item.u) {
            el.classList.toggle('saved', !saved);
            el.setAttribute('aria-pressed', String(!saved));
            el.setAttribute(
              'aria-label',
              (saved ? tr('收藏', 'Save ') : tr('取消收藏', 'Unsave ')) + (names[item.n] || item.n),
            );
          }
      }
    } else if (Object.hasOwn(channelLabels, t.channel)) {
      channel = t.channel;
      write('channel', channel);
      render();
      $('[data-channel="' + channel + '"]').focus({ preventScroll: true });
    } else if (t.view) {
      list = t.view === 'list';
      write('list', list);
      render();
    } else if (t.filter !== undefined) {
      const x = btn.parentNode.scrollLeft;
      filter = t.filter;
      limit = slugs[route] ? Infinity : 32;
      render();
      if ($('.tabs')) $('.tabs').scrollLeft = x;
    } else if (btn.id === 'more') {
      limit += 32;
      render();
    } else if (btn.id === 'wipe') {
      historyIds = [];
      write('recent', []);
      filter = '';
      render();
    } else if (btn.closest('.hot')) {
      select.selectedIndex = 0;
      engine();
      field.value = btn.textContent;
      localSearch();
    }
  });
  function localSearch() {
    if (!field.value.trim()) {
      go();
      return;
    }
    route = 'results';
    filter = '';
    limit = 32;
    render();
    scrollTo(0, 0);
  }
  function engine() {
    $('#ename').textContent = select.value;
    field.placeholder = select.selectedIndex
      ? tr('在 ' + select.value + ' 中搜索', 'Search ' + select.value)
      : tr('搜索平台、工具或业务需求', 'Find tools, sites or keywords');
    if (!select.selectedIndex && field.value.trim()) localSearch();
  }
  select.onchange = engine;
  field.oninput = () => {
    form.classList.toggle('has', !!field.value);
    if (!select.selectedIndex) localSearch();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!field.value.trim()) return field.focus();
    if (!select.selectedIndex) {
      localSearch();
      return;
    }
    window.open(
      [
        '',
        'https://www.google.com/search?q=',
        'https://www.baidu.com/s?wd=',
        'https://www.bing.com/search?q=',
        'https://github.com/search?q=',
        'https://gemini.google.com/app?q=',
      ][select.selectedIndex] + encodeURIComponent(field.value.trim()),
      '_blank',
      'noopener,noreferrer',
    );
  };
  $('#clear').onclick = () => {
    go();
    field.focus();
  };
  document.onkeydown = (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      if (field.value) go();
      field.blur();
    }
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && document.activeElement !== field) {
      e.preventDefault();
      scrollTo(0, 0);
      field.focus();
    }
  };
  for (let breakpoint of [800, 1110])
    matchMedia('(max-width:' + breakpoint + 'px)').onchange = () => {
      if (route === 'home') render();
    };
  let useStaticMarkup = location.protocol !== 'file:';
  if (location.protocol === 'file:') {
    for (const a of $$('a[href^="/"]')) {
      const [slug, hash] = a.getAttribute('href').slice(1).split('#');
      a.href = (slug || 'index') + '.html' + (hash ? '#' + hash : '');
    }
  }
  go();
})();
