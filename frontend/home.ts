import type {BoardItem} from './data.ts'
import {esc,day} from './view.ts'

export function home(boards:Record<string,BoardItem[]>){
 const bus=boards.bus??[]
 return {
  worship:(boards.worship??[]).map(w=>`<li><h3>${esc(w.title)}</h3><b><span>${esc(w.fields.day)}</span>${esc(w.fields.time)}</b><p>${esc(w.excerpt)}</p><p>${esc(w.fields.place)}</p></li>`).join(''),
  orders:(boards.orders??[]).map(o=>`<li><b>${esc(o.title)}</b><span>${esc(o.excerpt)}</span><i>${esc(o.fields.who)}</i></li>`).join(''),
  words:(boards.words??[]).map(w=>{const url="/words/"+esc(w.slug),title=esc(w.title);return `<li><span>${esc(day(w.fields.date))} ${esc(w.fields.verse)}</span><h3>${url?`<a href="${url}">${title}</a>`:title}</h3><p>${esc(w.excerpt)}</p></li>`}).join(''),
  stops:String(Math.max(1,bus.length)),
  bus:bus.map((b,i)=>`<li style="--i:${i}"><b>${esc(b.fields.time)}</b><h3>${esc(b.title)}</h3><p>${esc(b.excerpt)}</p>${b.fields.back?`<p>돌아오는 차 ${esc(b.fields.back)}</p>`:''}</li>`).join(''),
  areas:(boards.areas??[]).map(a=>`<li><canvas aria-hidden="true"></canvas><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p><p><b>${esc(a.fields.when)}</b>${esc(a.fields.house)}</p></li>`).join(''),
  homeNews:(boards.news??[]).map(n=>`<li><b>${esc(day(n.fields.date))}</b><h3><a href="/news/${esc(n.slug)}">${esc(n.title)}</a></h3><p>${esc(n.excerpt)}</p></li>`).join(''),
 }
}
