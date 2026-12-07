// Builds the 1920x1080 film (film169.html, render169.cjs) from the approved vertical film.
const fs = require('fs'); let s = fs.readFileSync(__dirname + '/film70.html', 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing ' + a); s = s.split(a).join(b); };
const rx = (re, b) => { if (!re.test(s)) throw new Error('no match ' + re); s = s.replace(re, () => b); };
rep('html,body{width:1080px;height:1920px;', 'html,body{width:1920px;height:1080px;'); rep('canvas{position:absolute;inset:0;width:1080px;height:1920px;', 'canvas{position:absolute;inset:0;width:1920px;height:1080px;');
rep('<canvas id="bg" width="1080" height="1920">', '<canvas id="bg" width="1920" height="1080">'); rep('<canvas id="fg" width="1080" height="1920">', '<canvas id="fg" width="1920" height="1080">'); rep('<canvas id="pt" width="1080" height="1920">', '<canvas id="pt" width="1920" height="1080">');
rep('<svg viewBox="0 0 1080 1920"></svg>', '<svg viewBox="0 0 1920 1080"></svg>'); rep("getUniformLocation(P,'R'),1080,1920", "getUniformLocation(P,'R'),1920,1080"); rep("d.setAttribute('viewBox','0 0 1080 1920');", "d.setAttribute('viewBox','0 0 1080 1920');d.setAttribute('preserveAspectRatio','xMidYMid slice');d.style.width='100%';d.style.height='100%';");
rep('P=(x,y,r,bl,a,fx,fy)=>[540+(x-540)*zoom+Math.sin(z*fx+a)*70,960+(y-960)*zoom+Math.cos(z*fy+a)*90,r*(1+.03*pulse)*zoom,bl,a+z*.35]', 'P=(x,y,r,bl,a,fx,fy)=>[960+(x/1080*1920-960)*zoom+Math.sin(z*fx+a)*90,540+(y/1920*1080-540)*zoom+Math.cos(z*fy+a)*52,r*.74*(1+.03*pulse)*zoom,bl,a+z*.35]');
rep('x:r(1)*1080,y:r(2)*2100', 'x:r(1)*1920,y:r(2)*1250'); rep('2000-((e.y+t*e.v)%2100)', '1150-((e.y+t*e.v)%1250)'); rep('.3:1,540,800,con)', '.3:1,960,470,con)');
rep("logo('mark',540,760,360+18*seg(t,0,6.67)", "logo('mark',960,405,265+12*seg(t,0,6.67)"); rep("logo('stack',540,930,lerp(590,430,k)+q*24", "logo('stack',960,540,lerp(450,335,k)+q*16"); rep("logo('stack',540,735,lerp(520,395,k)+seg(t,67.5,70)*8", "logo('stack',960,385,lerp(365,275,k)+seg(t,67.5,70)*5");
rep(",1290]", ",735]"); rep(",1320]", ",585]"); rep(",1120]", ",650]"); rep(",1420]", ",900]");
rep("e.className=t<S.w?'t chrome':'t';", "e.className=t<S.w?'t chrome':t<S.m?'t side':'t';");
rep('cx=540,cy=800', 'cx=960,cy=455'); rep('x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r', 'x=cx+Math.cos(a)*r*1.65,y=cy+Math.sin(a)*r*.86');
rep("$('lap').style.visibility=t<65.7?'visible':'hidden';$('lap').style.opacity=a*lo;$('lap').style.transform=`translateX(${-(1-lo)*520}px) translateY(${-90+Math.sin(t)*5}px) scale(${lerp(.62,.86,a)+z*.035})", "$('lap').style.visibility='visible';$('lap').style.opacity=a;$('lap').style.transform=`translateX(${-(1-lo)*345}px) translateY(${-62+Math.sin(t)*4}px) scale(${lerp(.62,1.02,a)+z*.025-(1-lo)*.16})");
rep("`translateY(${(1-pe)*260-20}px) scale(${lerp(.68,1.08,pe)+seg(t,65.7,67.5)*.035})", "`translateX(530px) translateY(${(1-pe)*170}px) scale(${lerp(.54,.88,pe)+seg(t,65.7,67.5)*.018})");
rep("(sh===S.r||sh===67.5?820:880)", "(sh===S.r?535:sh===67.5?402:455)");
rep("'cards/fovo.jpg',FS+'07.jpg'", "'cards/fovo.jpg',FS+'07.jpg'");
rep('</style>', `.t{left:150px;right:150px;font-size:92px}.t.chrome{font-size:112px}.t.side{left:95px;right:auto;width:760px;text-align:left;font-size:82px}
#y22{left:95px;right:auto;width:760px;top:175px;text-align:left;font-size:230px}#dyn{left:101px;right:auto;width:760px;top:440px;text-align:left}.mkp{inset:auto;left:835px;top:-400px;width:1080px;height:1920px}
#mw{top:365px;font-size:172px}#fin{top:665px}#fin .lab{font-size:27px}#fin div+div{margin-top:20px;font-size:66px}
#vcard,.back{left:300px;top:150px;width:1320px;height:780px;border-radius:36px}#vcard>img:not(#vmark){left:520px;width:800px}.back img{left:520px;width:800px}.back{background:#0d0d0f}#vshade{background:linear-gradient(90deg,#09080a 0,#09080a 39%,rgba(9,8,10,.62) 44%,rgba(9,8,10,0) 58%)}#vnum{left:62px;top:54px;font-size:112px}#vtot{top:170px}#vtext{left:62px;right:auto;width:430px;bottom:62px}#vcat{font-size:20px;line-height:1.45}#vnm{font-size:84px;line-height:.98}#vlist{font-size:34px}
.nd{width:150px;height:150px;margin:-75px 0 0 -75px}#hub{left:825px;top:320px;width:270px;height:270px}#hub{font-size:48px}#str{height:150px;margin-top:-75px}
</style>`);
rep('PC.clearRect(0,0,1080,1920)', 'PC.clearRect(0,0,1920,1080)'); rep('Array.from({length:150}', 'Array.from({length:85}'); rep("VB2=fill($('vb2'));", "VB2=fill($('vb2'));VI[3].style.objectPosition='22% 50%';");
fs.writeFileSync(__dirname + '/film169.html', s);
let r = fs.readFileSync(__dirname + '/render37.cjs', 'utf8');
r = r.replace('film70.html', 'film169.html').replace('width: 1080, height: 1920', 'width: 1920, height: 1080').replace('c.right > 1080 || c.top < 0 || c.bottom > 1920', 'c.right > 1920 || c.top < 0 || c.bottom > 1080').replace('c.left < 40 || c.right > 1040', 'c.left < 40 || c.right > 1880').replace("if (c.top < 548 || c.bottom > 1315 || c.left < 8 || c.right > 1072) add('.ly-zone', t);", "if (c.top < 12 || c.bottom > 1068 || c.left < 840 || c.right > 1908) add('.ly-zone', t);").replace('scale=225:-1,tile=8x', 'scale=450:-1,tile=4x').replace('ts.length / 8', 'ts.length / 4');
fs.writeFileSync(__dirname + '/render169.cjs', r);
