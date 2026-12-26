(() => {
  const $ = id => document.getElementById(id);
  const en = document.documentElement.lang === 'en';
  const t = (zh,english) => en ? english : zh;
  const places = JSON.parse($('places').textContent);
  const fields = [...$('fields').children];
  const pick = list => list[Math.floor(Math.random()*list.length)];
  const number = max => Math.floor(Math.random()*max);
  let rows, index, timer;
  function generate() {
    const pool = places.filter(([state,,city]) =>
      (!$('state').value || state === $('state').value) && (!$('city').value || city === $('city').value));
    const unit = $('type').value;
    const used = new Set();
    rows = Array.from({length:Number($('size').value)}, () => {
      const [state,,city,zip,area] = pick(pool);
      const first = pick(['Alex','Taylor','Jordan','Casey','Jamie','Morgan','Avery','Sam']);
      const last = pick(['Lee','Brooks','Walker','Chen','Miller','Davis','Hayes','Moore']);
      const road = pick(['Sample Harbor Rd','Demo Ridge Ave','Example Pines Dr','Test Orchard Ln','Sample Creek St']);
      let id;
      do { id = number(9900)+100; } while (used.has(id));
      used.add(id);
      return {
        name: first+' '+last, address1: id+' '+road, address2: unit ? unit+' '+(number(899)+101) : '',
        city, state, zip, country:'US', phone:'('+area+') 555-01'+String(number(100)).padStart(2,'0'),
        email: first.toLowerCase()+'.'+id+'@example.com',
      };
    });
    index=0;
    render();
  }
  function render() {
    const a=rows[index];
    $('preview').textContent=[a.name,a.address1,a.address2,a.city+', '+a.state+' '+a.zip,'United States'].filter(Boolean).join('\n');
    $('position').textContent=(index+1)+' / '+rows.length;
    $('prev').disabled=index===0;
    $('next').disabled=index===rows.length-1;
    fields.forEach((button,i)=>{
      const value=Object.values(a)[i];
      button.disabled=!value;
      button.querySelector('strong').textContent=value||'—';
    });
  }
  function cities() {
    const state=$('state').value;
    const options=places.filter(p=>p[0]===state).map(p=>new Option(p[2]+' · '+p[3],p[2]));
    $('city').replaceChildren(new Option(t('随机城市','Random city'),''),...options);
    $('city').disabled=!state;
    generate();
  }
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      clearTimeout(timer);
      $('status').textContent=t('已复制','Copied');
      timer=setTimeout(()=>$('status').textContent='',1700);
    } catch {
      window.prompt(t('请手动复制','Copy manually'),text.replaceAll('\n',', '));
    }
  }
  function download(format) {
    const csv = format==='csv';
    const content = csv ? '\uFEFF'+[Object.keys(rows[0]),...rows.map(Object.values)]
      .map(line=>line.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n') : JSON.stringify(rows,null,2);
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([content],{type:csv?'text/csv;charset=utf-8':'application/json'}));
    link.download='ai365-test-addresses-'+rows.length+'.'+format;
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),10000);
  }
  $('state').onchange=cities;
  for (const key of ['type','city','size']) $(key).onchange=generate;
  $('generate').onclick=generate;
  $('prev').onclick=()=>{index--;render()};
  $('next').onclick=()=>{index++;render()};
  $('copy').onclick=()=>copy($('preview').textContent);
  fields.forEach(b=>b.onclick=()=>copy(b.querySelector('strong').textContent));
  for (const key of ['csv','json']) $(key).onclick=()=>download(key);
  if (location.protocol==='file:') for (const a of document.querySelectorAll('a[href^="/"]')) {
    const [path,hash]=a.getAttribute('href').slice(1).split('#');
    a.href=(path||'index')+'.html'+(hash?'#'+hash:'');
  }
  cities();
})();
