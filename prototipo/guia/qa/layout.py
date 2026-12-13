"""Inspeção geométrica do guia, versão livre e diálogos em Chromium offline."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from collections import Counter

base=Path(__file__).resolve().parents[2]
issues=Counter()
errors=[]
scan=r"""() => {
 const hits=new Set(), ratio=1.5;
 const name=el=> el.tagName+'.'+(el.className||el.id||el.parentElement?.className||'').toString().split(' ').slice(0,2).join('.');
 const area=document.querySelector('#stage');
 const modal=area.querySelector('[role=dialog]');
 const root=modal||document.body;
 if (document.body.scrollWidth>innerWidth+ratio)hits.add('documento');
 const texts=[];
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
    const t=walker.currentNode, el=t.parentElement;
    if(!t.data.trim()||el.closest('option,script,style,svg,.sr-only,.skip,[hidden],noscript,details:not([open]) > :not(summary)'))continue;
    const c=getComputedStyle(el);
    if(c.visibility==='hidden'||c.display==='none'||!el.getClientRects().length)continue;
    const r=document.createRange(); r.selectNodeContents(t);
    const boxes=Array.from(r.getClientRects()).filter(b=>b.width>1&&b.height>2);
    if(!boxes.length)continue;
    let a=el, clip=null, container=null;
    while(a&&a!==document.body){
        const css=getComputedStyle(a);
        if(!container && (a.matches('button,.card,.arow,.pres-row,.btn,.chip,.sum,.fchip,.tabbar a,.seg,.gd-instruction,.gd-controls,.kpi-card,.gd-brand,td,th,.tal-item,.rm-check,.lg-demo-btn')))container=a;
        if(css.overflowX==='hidden'||css.overflowX==='clip'){clip=a; break}
        if(['scroll','auto'].includes(css.overflowX))break;
        a=a.parentElement;
    }
    for(const b of boxes){
       if(clip){
         let q=clip.getBoundingClientRect();
         if(q.width>2&&(b.right>q.right+ratio||b.left<q.left-ratio))hits.add('corte '+name(clip)+' > '+name(el));
       }
       if(container){
         let q=container.getBoundingClientRect();
         if(q.width>2&&(b.right>q.right+ratio||b.left<q.left-ratio))hits.add('largura '+name(container)+' > '+name(el));
         if(q.height>2&&(b.bottom>q.bottom+3||b.top<q.top-3)&&container.matches('button,.btn,.fchip,.tabbar a'))hits.add('altura '+name(container));
       }
       let host=el.closest('.app-body,.wide-in,.tabbar,.sticky-save,.topbar,.footer,#gd-list,#gd-helpbox,.r-modal,.screen,.lg-wrap');
       if(host)texts.push({el,host,b});
    }
 }
 texts.sort((x,y)=>x.b.top-y.b.top);
 for(let i=0;i<texts.length;i++){
   let t=texts[i],x=t.b;
   for(let k=i+1;k<texts.length;k++){
      let o=texts[k],y=o.b;
      if(y.top>=x.bottom-3)break;
      if(t.el===o.el||t.host!==o.host||t.el.contains(o.el)||o.el.contains(t.el))continue;
      if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>3 && Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>4)
        hits.add('sobreposição '+name(t.el)+' / '+name(o.el));
   }
 }
 for(const el of root.querySelectorAll('#stage,.app-body,.wide,.wide-in,.r-modal,.phone,.screen,.tabbar,.sticky-save,.card,.pres-row,.gd-controls,.g-head,.g-tabs,.fech-kpis,.subtabs,.scope-box,.lg-card')){
   if(el.clientWidth && el.scrollWidth>el.clientWidth+2)hits.add('excesso '+name(el));
 }
 return [...hits];
}"""
count=0
widths=[320,360,390,768,1040,1366]
def inspect(label):
    global count
    for w in widths:
        page.set_viewport_size(dict(width=w,height=740 if w<768 else 820))
        page.evaluate('document.documentElement.offsetWidth')
        for issue in page.evaluate(scan):
            issues[(label,issue)]+=1
        count+=1
    page.set_viewport_size(dict(width=1366,height=820))

def click(sel):
    page.locator(sel).first.click()
    page.wait_for_timeout(65)

with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport=dict(width=1366,height=820),reduced_motion="reduce")
    page.context.set_offline(True)
    page.set_default_timeout(4000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto((base/'Guia-e-DUC.html').as_uri())
    click('#gd-all')
    routes=page.locator('[data-route]').evaluate_all('es=>es.map(e=>e.dataset.route)')
    for route in routes:
        click('[data-route="'+route+'"]')
        inspect(route)
        if route=='gestao/risco':
            for btn in ('riscoAbrirAcao','riscoAbrirConfig'):
                click('[data-act='+btn+']')
                inspect(btn)
                click('.r-modal-bg button[aria-label=Fechar]')
        if route=='presenca':
            click('.pres-dates summary')
            inspect('calendário')
        if route=='aluno/lucas/fechamento':
            click('[data-bim=FINAL]')
            inspect('final')
            click('[data-act=talAbrirAdd]')
            inspect('inclusão')
        if route=='portal/fechamento':
            click('[data-bim="3"]')
            inspect('ciência')
    click('#gd-tour')
    for i in range(9):
        click('[data-step="'+str(i)+'"]')
        inspect('roteiro '+str(i+1))
    browser.close()
print('Vistas medidas',count,'Erros JS',errors)
for key,n in issues.items():print(*key,n)
if errors or issues:raise SystemExit(1)
