from playwright.sync_api import sync_playwright
U='http://localhost:8123/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(); errs=[]
    def page(scheme,w=390,h=844):
        pg=b.new_context(viewport={'width':w,'height':h},color_scheme=scheme).new_page(); pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(U); return pg
    pg=page('dark'); pg.click('[data-a="set:im"]'); pg.click('[data-a=go]'); pg.wait_for_selector('[data-a=done]',timeout=6000); pg.screenshot(path='1.png')
    pg.dblclick('[data-a=done]'); print('double appui → phase:',pg.locator('h2').first.inner_text())
    pg.locator('#pool button').nth(0).click(); pg.locator('#pool button').nth(1).click(); pg.screenshot(path='2.png'); pg.wait_for_timeout(750)
    pg.click('[data-a=sub]'); print(pg.locator('[data-a=sub]').inner_text()); pg.click('[data-a=sub]'); pg.wait_for_timeout(300); pg.screenshot(path='3.png')
    pg=page('light'); pg.click('[data-a="set:ca"]'); pg.click('[data-a=go]'); pg.wait_for_selector('[data-a=done]',timeout=6000); pg.screenshot(path='6.png'); pg.goto(U); pg.reload(); pg.click('[data-a="set:pr"]'); pg.locator('[data-a^="q:"]').nth(4).click(); pg.click('[data-a=go]'); pg.wait_for_selector('[data-a=done]',timeout=6000); pg.screenshot(path='4.png')
    small=pg.evaluate("[...document.querySelectorAll('button,a,input')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<44).length"); print('cibles <44px',small)
    pg.click('[data-a=done]'); pg.wait_for_timeout(300); pg.screenshot(path='5.png')
    pg=page('light',360,640); pg.route('**/*.webp',lambda r:r.abort()); pg.click('[data-a="set:im"]'); pg.click('[data-a=go]'); pg.wait_for_timeout(700); print('hors ligne:',pg.locator('#app').inner_text()[:90].replace('\n',' | ')); pg.unroute('**/*.webp'); pg.click('[data-a=retry]'); pg.wait_for_selector('[data-a=done]',timeout=6000); print('réessai ok')
    print('ERR',errs)
