import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const mark=readFileSync('../logo.svg','utf8').split('scale(2.05)">')[1].split('</g>')[0]
const N='#102D66',Y='#FFB72C',W='#FFFDF5',B='#2861D2',L='#BBD8FF',M='#68E1CF',D='#081E49'
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const g=(x,y,a,s)=>`<g transform="translate(${x} ${y}) rotate(${a})">${s}</g>`
const rect=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`
const dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`
const path=(d,f='none',c='none',w=0)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const txt=(x,y,size,s,f=W,b=700,align='start',ls=0)=>`<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-weight="${b}" font-size="${size}" text-anchor="${align}" letter-spacing="${ls}" fill="${f}">${s}</text>`
const star=(x,y,k)=>g(x,y,0,`<g transform="scale(${k})">${path('M0 -40Q4 -4 36 0Q4 4 0 40Q-4 4 -36 0Q-4 -4 0 -40',Y)}</g>`)
const pencil=g(0,0,0,rect(0,0,46,240,9,Y)+rect(0,0,46,35,9,'#FF856D')+rect(0,30,46,17,0,L)+rect(29,47,17,193,0,'#EC8216')+path('M0 240H46L23 300Z','#FFE2AD')+path('M14 277H32L23 300Z',D))
const tick=(x,y)=>g(x,y,0,rect(0,0,45,45,12,M)+path('M11 22L20 31L36 12','none',N,6))
function render(i,tag,one,two,art,footer){
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">${rect(0,0,1080,1350,0,N)}
${seq(7,j=>path('M'+(810+j*35)+' 0 Q1050 180 1180 '+(130+j*25),'none','#194183',3))}
${g(118,111,0,'<g transform="scale(.24)">'+mark+'</g>')}${txt(178,116,36,'Trạm Thi V-SAT',W,700,'start',-1)}
${txt(1000,113,25,'0'+i+'   /   '+tag,L,700,'end',2)}
${rect(80,166,920,2,1,'#426297')}
${txt(73,300,100,one,W,700,'start',-4)}${txt(73,415,100,two,Y,700,'start',-4)}
${path('M-80 968Q154 333 624 519T1160 720V1028Q843 1270 397 1117T-80 968','#173F8A')}
${seq(5,j=>path('M-40 '+(856+25*j)+' Q230 '+(1220+j*30)+' 587 '+(727+j*35)+' T1130 '+(630+j*27),'none','#2958AB',3))}
${art}${rect(80,1190,920,2,1,'#426297')}${dot(94,1260,11,Y)}${txt(126,1271,32,footer,W,700)}${path('M929 1260H995M974 1239L995 1260L974 1281','none',Y,7)}</svg>`
writeFileSync(i+'.svg',svg);for(let [w,file] of [[1080,i+'.png'],[360,i+'-preview.png']])execFileSync('rsvg-convert',['-w',String(w),'-o',file,i+'.svg'])
}
const bag=g(75,624,-10,path('M127 23V-6Q127 -53 177 -53H205Q255 -53 255 -6V23','none',Y,22)+rect(-12,199,400,232,55,D)+rect(0,0,378,437,119,B)+rect(17,125,344,292,75,'#2051AF')+rect(18,243,341,182,48,Y)+rect(30,279,321,13,6,N)+rect(71,278,19,57,9,W)+g(161,116,0,'<g transform="scale(.31)">'+mark+'</g>'))
const calc=g(114,847,-17,rect(0,9,180,248,24,D)+rect(0,0,180,248,24,L)+rect(15,19,150,54,9,N)+txt(147,59,35,'150',M,700,'end')+seq(12,j=>rect(17+j%3*51,91+Math.floor(j/3)*37,43,28,8,j===11?Y:W)))
const board=g(394,493,7,rect(7,18,536,555,40,D)+rect(0,0,536,555,40,Y)+rect(20,24,496,505,28,W)+rect(148,-12,240,65,21,B)+rect(197,11,142,13,6,L)+txt(58,132,38,'Trước khi đi thi',N)+seq(3,j=>tick(54,182+j*101)+txt(121,217+j*101,33,['Lịch và phòng thi','Giấy tờ cần mang','Thử thi trên máy'][j],N))+rect(53,473,413,4,2,L))
render(1,'TRƯỚC GIỜ THI','Checklist trước','ngày thi V-SAT',bag+board+calc+g(960,731,14,pencil)+star(955,544,1)+star(106,544,.6),'Lưu lại để kiểm tra trước khi đi thi')
const arc=(a,b,c)=>{let pt=t=>[Math.sin(t*Math.PI/45)*214,-Math.cos(t*Math.PI/45)*214].join(' ');return path('M'+pt(a+1.7)+' A214 214 0 0 1 '+pt(b-1.7),'none',c,42)}
const clock=g(315,819,0,rect(-38,-316,76,69,12,W)+rect(-62,-330,124,39,13,Y)+dot(0,13,259,D)+dot(0,0,259,W)+dot(0,0,242,N)+arc(0,35,Y)+arc(35,75,M)+arc(75,90,L)+seq(60,j=>g(0,0,j*6,rect(-2,-181,4,j%5?9:22,2,W)))+txt(0,25,121,'90',W,700,'middle',-5)+txt(0,83,34,'PHÚT',L,700,'middle',4))
render(2,'CHIẾN THUẬT','90 phút làm Toán','V-SAT chia sao?',clock+seq(3,j=>g(626,565+j*188,0,txt(0,65,67,[35,40,15][j]+' phút',[Y,M,L][j],700,'start',-2)+txt(1,123,36,['Làm câu chắc tay','Xử lý câu khó','Kiểm tra lại bài'][j])+rect(0,155,366,2,1,'#537DCA')))+star(105,535,.65),'Thử cách chia này khi luyện đề')
const notes=g(232,557,-4,rect(10,22,691,571,34,D)+rect(0,0,691,571,34,W)+seq(12,j=>rect(42+j*54,-20,18,58,9,B))+txt(65,113,38,'Điểm thi thử',N)+txt(624,110,25,'VÍ DỤ',B,700,'end',2)+seq(5,j=>rect(68,178+j*53,551,2,1,L))+path('M106 315L334 222L560 363','none',B,12)+seq(3,j=>dot(106+227*j,[315,222,363][j],21,N)+dot(106+227*j,[315,222,363][j],11,Y)+txt(106+227*j,[277,184,325][j],47,[90,96,87][j],N,700,'middle')+txt(106+227*j,435,29,'Đề '+(j+1),N,400,'middle'))+rect(68,475,552,64,15,'#CEFAEF')+txt(343,518,32,'Lần này mình sai ở đâu?',N,700,'middle'))
render(3,'CHỮA ĐỀ','Cày đề mãi,','sao điểm chưa tăng?',notes+g(126,706,-9,pencil)+star(117,580,.8)+star(978,1110,.9),'Tìm nguyên nhân  •  Ghi lại  •  Thử bài mới')
