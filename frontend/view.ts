import type {SiteData} from './data.ts'

export const esc=(value:string)=>String(value||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const lines=(value='')=>value.split('\n').map(line=>line.trim()).filter(Boolean)
const web=(value='')=>/^https?:\/\//.test(value)?value:''
const day=(value='')=>{const m=value.match(/(\d{4})\D(\d{1,2})\D(\d{1,2})/);return m?`${Number(m[2])}월 ${Number(m[3])}일`:value}

export function view({boards,form}:SiteData){
 const info=boards.info?.[0],f=info?.fields??{},name=info?.title||'교회',phone=f.phone||'',bus=boards.bus??[]
 const slots:Record<string,string>={
  name:esc(name),phone:esc(phone),tel:esc(phone.replace(/[^\d+]/g,'')),address:esc(f.address),business:esc(f.business),pastor:esc(f.pastor),order:esc(f.order),
  notice:esc(form?.description||''),tips:lines(f.notice).map(l=>`<li>${esc(l)}</li>`).join(''),
  worship:(boards.worship??[]).map(w=>`<li><h3>${esc(w.title)}</h3><b><span>${esc(w.fields.day)}</span>${esc(w.fields.time)}</b><p>${esc(w.excerpt)}</p><p>${esc(w.fields.place)}</p></li>`).join(''),
  orders:(boards.orders??[]).map(o=>`<li><b>${esc(o.title)}</b><span>${esc(o.excerpt)}</span><i>${esc(o.fields.who)}</i></li>`).join(''),
  words:(boards.words??[]).map(w=>{const url=web(w.fields.link),title=esc(w.title);return `<li><span>${esc(day(w.fields.date))} ${esc(w.fields.verse)}</span><h3>${url?`<a href="${esc(url)}" target="_blank" rel="noopener">${title}</a>`:title}</h3><p>${esc(w.excerpt)}</p></li>`}).join(''),
  stops:String(Math.max(1,bus.length)),
  bus:bus.map((b,i)=>`<li style="--i:${i}"><b>${esc(b.fields.time)}</b><h3>${esc(b.title)}</h3><p>${esc(b.excerpt)}</p>${b.fields.back?`<p>돌아오는 차 ${esc(b.fields.back)}</p>`:''}</li>`).join(''),
  areas:(boards.areas??[]).map(a=>`<li><canvas aria-hidden="true"></canvas><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p><p><b>${esc(a.fields.when)}</b>${esc(a.fields.house)}</p></li>`).join(''),
  news:(boards.news??[]).map(n=>`<li><b>${esc(day(n.fields.date))}</b><h3>${esc(n.title)}</h3><p>${esc(n.excerpt)}</p></li>`).join(''),
 }
 const schema={'@type':'Church',name,telephone:phone,address:f.address||'',description:info?.excerpt||''}
 return {slots,schema}
}
