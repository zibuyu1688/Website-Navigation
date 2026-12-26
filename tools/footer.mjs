const qr = 'assets/images/zhuomo-shengyi.webp';

export function footer(t) {
  return `<footer class="site-footer-info" aria-label="${t('网站底部信息','Site information')}">
  <div class="site-footer-panels">
    <section>
      <h2>${t('关于 AI365 电商导航','About AI365')}</h2>
      <p>${t('AI365 为电商卖家整理常用网站和 AI 工具。从选品、找货源，到做商品图、写详情页、查物流，按手头的任务就能找到对应的工具。常用网站可以收藏，下次打开直接用。','AI365 groups websites and AI tools by seller task, from sourcing products and creating listing images to writing descriptions and tracking orders. Save your favorites for quick access next time.')}</p>
      <div class="footer-links">
        <a href="https://virtualbrains.feishu.cn/wiki/SHUPwNzcbi3SkGkV3Vgcptb0nVb?from=from_copylink" rel="noopener noreferrer" target="_blank">${t('小众网址','Niche sites')} ↗</a>
        <a href="${t('/','/en')}#tech_blog">${t('技术实战','Technical guides')}</a>
        <a href="${t('/','/en')}#craft_apps">${t('开源创作软件','Open-source apps')}</a>
      </div>
    </section>
    <section>
      <h2>${t('友情链接','Partner sites')}</h2>
      <div class="footer-links footer-partners">
        <a href="https://www.scys.ai/" target="_blank" rel="noopener noreferrer">生财笔记 ↗</a>
        <a href="https://www.printmark.top/" target="_blank" rel="noopener noreferrer">唛头侠 ↗</a>
      </div>
    </section>
    <section class="footer-wechat-panel">
      <a href="${qr}" target="_blank" rel="noopener">
        <img loading="lazy" width="175" height="175" src="${qr}" alt="${t('放大琢磨生意公众号二维码','Open the full WeChat QR code')}">
      </a>
      <div><h2>琢磨生意</h2><p>${t('微信扫码关注公众号','Scan to follow on WeChat')}</p></div>
    </section>
  </div>
  <div class="footer-notices">
    <p><strong>${t('免责说明','Disclaimer')}</strong> ${t('本站收录的外部网站由第三方独立运营，收录不代表推荐或担保。功能、收费和服务条款以对方网站为准。付款或授权前，请核实网站身份和所需权限。','External sites operate independently. Listing a site does not imply endorsement or a guarantee. Check the provider’s features, fees, terms and requested permissions before paying or granting access.')}</p>
    <p><strong>${t('隐私声明','Privacy')}</strong> ${t('站内搜索在浏览器中完成。收藏、最近使用、语言和显示偏好保存在当前设备。使用外部搜索或访问第三方网站时，适用对应服务的隐私规则。','Site search runs in your browser. Favorites, recent visits, language and display preferences are stored on this device. External searches and links are subject to the privacy policies of the services you visit.')}</p>
  </div>
</footer>`;
}
