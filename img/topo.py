"""Gera img/topo.svg, a ilustração do topo (colinas, lago e cerejeira)."""
import math, random, pathlib
random.seed(27)
W, H = 1740, 560
o = [f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMaxYMid slice">
<defs><linearGradient id="c" x2="0" y2="1"><stop stop-color="#efc6cf"/><stop offset="1" stop-color="#fde6dc"/></linearGradient>
<linearGradient id="l" x2="0" y2="1"><stop stop-color="#fbdcd4"/><stop offset="1" stop-color="#d9a3b0"/></linearGradient>
<linearGradient id="t"><stop stop-color="#8a5a5e"/><stop offset="1" stop-color="#4b2a31"/></linearGradient>
<g id="f">''']
for a in range(5):
    o.append(f'<path transform="rotate({a*72})" d="M0-2C-11-9-11-22-4-27L0-23 4-27C11-22 11-9 0-2Z"/>')
o.append('<circle r="4" fill="#b8485c"/><g stroke="#c9647a" stroke-width="1.2">' + ''.join(f'<path transform="rotate({a*72+36})" d="M0-3V-12"/>' for a in range(5)) + '</g></g></defs>')
o.append(f'<path fill="url(#c)" d="M0 0H{W}V{H}H0Z"/><circle cx="840" cy="190" r="74" fill="#fff4ea"/><circle cx="840" cy="190" r="104" fill="#fff4ea" opacity=".35"/>')
for x, y, s in ((420, 120, 1), (1010, 95, .8), (650, 60, .6)):
    o.append(f'<path transform="translate({x} {y}) scale({s})" fill="#fff" opacity=".55" d="M0 30C10 4 45 4 58 18 74-12 122-8 130 20 160 12 178 26 180 40H-20Q-14 30 0 30Z"/>')
o.append('''<path fill="#e3b4bf" d="M0 330C160 300 260 220 400 235S600 330 760 300 980 190 1130 215 1400 330 1740 260V560H0Z"/>
<path fill="#c98f9f" d="M0 390C200 340 330 300 500 330S800 400 960 350 1220 270 1400 310 1600 360 1740 330V560H0Z"/>
<path fill="#a96d80" d="M0 425C180 400 380 372 560 398S900 425 1090 392 1500 370 1740 400V560H0Z"/>
<path fill="url(#l)" d="M0 432Q500 418 900 430T1740 426V560H0Z"/>
<path fill="#fff4ea" opacity=".75" d="M770 446h140v5H770zM800 464h90v5h-90zM745 484h180v5H745zM815 505h60v5h-60z"/>
<path fill="#fff" opacity=".4" d="M300 470h170v4H300zM500 520h210v4H500zM1010 478h150v4h-150z"/>
<path fill="#7b4657" d="M1090 560C1200 480 1330 458 1480 462S1680 470 1740 466V560Z"/>
<path fill="#94586a" d="M1130 560C1240 496 1350 474 1480 474S1680 482 1740 478V560Z"/>
<path fill="url(#t)" d="M1490 500C1530 440 1530 370 1512 290 1500 236 1520 190 1560 150L1580 166C1552 206 1548 240 1566 282 1584 250 1620 220 1690 190L1700 208C1640 238 1600 280 1592 330 1586 400 1606 460 1650 502Z"/>
<g fill="none" stroke="#5f363d" stroke-linecap="round"><path stroke-width="17" d="M1520 300C1460 230 1370 190 1250 176"/><path stroke-width="9" d="M1390 210C1330 150 1240 110 1130 112M1330 186C1290 220 1240 236 1180 240"/><path stroke-width="13" d="M1560 170C1540 110 1470 60 1380 40M1572 160C1610 100 1660 60 1740 40"/><path stroke-width="6" d="M1460 74C1400 90 1330 80 1270 40"/></g>''')
cl = [(1250,176,70),(1180,150,60),(1130,112,48),(1180,240,44),(1330,170,70),(1400,205,62),(1380,45,75),(1270,40,60),(1470,70,80),(1560,60,85),(1650,80,90),(1720,130,80),(1690,200,70),(1600,150,70),(1500,150,60),(1320,95,50),(1460,250,45),(1710,30,60)]
cores = ['#f6bcc6', '#f9ced4', '#efa3b1', '#fde1e3']
for x, y, r in cl:
    o.append(f'<ellipse cx="{x}" cy="{y+8}" rx="{r*.95:.0f}" ry="{r*.62:.0f}" fill="#dc8b9c"/>')
fl = []
for x, y, r in cl:
    for _ in range(int(r * .42)):
        a, d = random.random() * 6.283, math.sqrt(random.random()) * r
        fl.append((x + d * math.cos(a) * 1.12, y + d * math.sin(a) * .78))
fl.sort(key=lambda p: -p[1])
for x, y in fl:
    o.append(f'<use href="#f" fill="{random.choice(cores)}" transform="translate({x:.0f} {y:.0f}) rotate({random.randint(0,71)}) scale({random.uniform(.62,1.02):.2f})"/>')
for _ in range(26):
    x, y = random.uniform(560, 1500), random.uniform(230, 520)
    o.append(f'<path fill="#f2a9b6" transform="translate({x:.0f} {y:.0f}) rotate({random.randint(0,359)}) scale({random.uniform(.5,1):.2f})" d="M0 0C-9-7-8-19 0-24 8-19 9-7 0 0Z"/>')
o.append('</svg>')
pathlib.Path(__file__).with_name('topo.svg').write_text('\n'.join(o))
