from playwright.sync_api import sync_playwright
import re
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':720,'height':900})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    U='http://localhost:8123/index.html'
    pg.goto(U); pg.screenshot(path='h.png',full_page=True)
    def w(): print('overflow',pg.evaluate('document.documentElement.scrollWidth-innerWidth'))
    w()
    for k in ['im','nb','ca','mo','pr','ni']:
        pg.goto(U); pg.reload(); pg.click(f'[data-a="set:{k}"]')
        pg.locator('[data-a^="q:"]').last.click()
        if k=='im': pg.screenshot(path='set.png',full_page=True)
        pg.click('[data-a="v:all"]'); pg.click('[data-a=go]'); pg.wait_for_selector('#clk',timeout=5000)
        it=pg.locator('.items')
        if k in('im',): seq=pg.locator('.items .im .ph').evaluate_all('l=>l.map(e=>e.getAttribute("style"))')
        if k=='ca': seq=pg.locator('.items .ca').all_inner_texts()
        if k=='nb': seq=''.join(pg.locator('.items .g span').all_inner_texts())
        if k=='mo': seq=[re.sub(r'^\d+','',x).strip() for x in pg.locator('.items .g span').all_inner_texts()]
        if k in('pr','ni'):
            seq=pg.evaluate("Object.fromEntries([...document.querySelectorAll('.items .fa')].map(e=>[e.querySelector('.ph').getAttribute('style'),e.textContent]))"); print('faces distinct',len(seq))
        pg.screenshot(path=f'm_{k}.png',full_page=True); w()
        pg.click('[data-a=done]')
        if k in('im','ca'):
            pool=pg.locator('#pool button').all_inner_texts() if k=='ca' else pg.locator('#pool .ph').evaluate_all('l=>l.map(e=>e.getAttribute("style"))')
            for s in seq: pg.locator('#pool button').nth(pool.index(s)).click()
        elif k=='nb': pg.keyboard.type(seq)
        elif k=='mo':
            for s in seq: pg.keyboard.type(s); pg.keyboard.press('Enter')
        else:
            for f in pg.locator('.items .fa').all(): f.locator('input').fill(seq[f.locator('.ph').evaluate('e=>e.getAttribute("style")')])
        if k in('im','pr'): pg.screenshot(path=f'r_{k}.png',full_page=True)
        (pg.wait_for_timeout(750),pg.click('[data-a=sub]'),pg.locator('[data-a=sub]').count() and pg.click('[data-a=sub]')); print(k,pg.locator('.big').inner_text().replace('\n',''),pg.locator('.stage>p').first.inner_text()); w()
    pg.set_viewport_size({'width':375,'height':760}); pg.goto(U); pg.reload(); pg.screenshot(path='h2.png',full_page=True); w()
    pg.goto(U+'#progres'); pg.wait_for_timeout(200); pg.screenshot(path='p2.png',full_page=True); w()
    pg.goto(U+'#atelier'); pg.click('[data-a=padd]'); pg.keyboard.type('Maison'); pg.click('[data-a=tt]'); print('table',pg.locator('.tb label').count(),pg.locator('.tb input').nth(99).input_value(),pg.locator('.tb input').nth(50).input_value()); w()
    pg.goto(U+'#duel'); pg.click('[data-a=mstart]')
    for _ in range(3):
        if not pg.locator('[data-a^=mplay]').count(): break
        pg.locator('[data-a^=mplay]').first.click(); pg.wait_for_selector('[data-a=done]',timeout=5000); pg.click('[data-a=done]'); (pg.wait_for_timeout(750),pg.click('[data-a=sub]'),pg.locator('[data-a=sub]').count() and pg.click('[data-a=sub]')); pg.click('[data-a=mnext]')
    print(pg.locator('h1').inner_text()); pg.goto(U+'#progres'); print(pg.locator('#app p').first.inner_text()); print('ERR',errs)
