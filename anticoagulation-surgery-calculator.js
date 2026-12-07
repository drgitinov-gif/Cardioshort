(() => {
"use strict";
const root=document.getElementById("peri-calc"); if(!root)return;
const $=id=>root.querySelector("#peri-"+id);
const societies=[["SIR 2019","sir"],["CIRSE 2021","cirse"],["CAR/CAIR 2026","car"],["EHRA 2021","ehra"],["ESC 2022","esc"],["CHEST 2022","chest"]];
const procedures=[["p","Торакоцентез",["Н","Н","Н","","",""]],["p","Лапароцентез",["Н","Н","Н","","",""]],["p","Плевральный дренаж (нетуннелируемый)",["Н","Н","Н","","",""]],["p","Нетуннелируемый дренаж асцита",["","Н","Н","","",""]],["p","Чрескожная биопсия почки",["В","В","В","В","В","В"]],["p","Нефростомия",["В","В","В","","",""]],["p","Дренирование глубокого внутрибрюшного абсцесса (не печень, почка или селезёнка)",["В","У","В","","",""]],["o","Грыжесечение",["","","","В","Н","НУ"]],["o","Резекция ободочной кишки",["","","","В","Н","В"]],["o","Большая ортопедическая операция",["","","","В","В","В"]],["o","Кардиохирургическая операция",["","","","В","","В"]],["e","Эндоскопия без биопсии",["","","","М","М","НУ"]],["e","Эндоскопия с простой биопсией",["","","","Н","Н","НУ"]],["e","Лапароскопическая холецистэктомия",["","","","В","Н","НУ"]],["v","Установка кава-фильтра",["Н","Н","Н","","",""]],["v","TIPS",["В","В","В","","",""]]];
const drugs=[["a","Апиксабан"],["r","Ривароксабан"],["d","Дабигатран"],["e","Эдоксабан"],["w","Варфарин"],["lp","Эноксапарин — профилактическая доза"],["lt","Эноксапарин — лечебная доза"],["h","НФГ внутривенно"]];
const riskNames={"Н":"Низкий","В":"Высокий","У":"Умеренный","М":"Минимальный","НУ":"Низкий–умеренный"};
const option=(v,t)=>new Option(t,v);
drugs.forEach(d=>$("drug").add(option(...d)));
function clear(){ $("results").replaceChildren(); $("results").hidden=true; }
function updateType(){ $("procedure").replaceChildren(); procedures.forEach((p,i)=>{if(p[0]===$("type").value)$("procedure").add(option(String(i),p[1]));}); clear(); }
function updateDrug(){ $("gfr-label").hidden=$("drug").value!=="d"; clear(); }
function result(i,r,d,k,g){
const oral=["a","r","d","e"].includes(d), high=r==="В",low=r==="Н";
const manual=["Автоматический интервал не указан: необходима индивидуальная оценка.","См. первоисточник."];
if(k<15||(d==="d"&&k<30))return manual;
if(k<30&&["lp","lt"].includes(d))return manual;
if(i===0){if(low)return [d==="w"?"МНО ≤ 3,0; оценить дополнительные риски":"Рутинная отмена не требуется","Не применимо, если терапия не прерывалась"];
if(k<30&&["a","d"].includes(d))return manual;
return [{a:"4–6 доз (уточнить по КК)",r:"2–3 дозы (уточнить по КК)",d:"4–8 доз (уточнить по КК)",e:"2 дозы",w:"5 суток; МНО ≤ 1,8",lp:"1 доза",lt:"24 ч",h:"4–6 ч; контроль антикоагуляции"}[d],oral?"24 ч":d==="w"?"На следующий день":d==="h"?"6–8 ч":"12 ч"];}
if(i===1){const j=low?0:high?2:1,t={a:["24 ч","48 ч","72 ч"],r:["24 ч","48 ч","48 ч"],d:["24 ч","48 ч","72 ч"],w:["5 суток; МНО ≤ 2","5 суток; МНО ≤ 1,5","5 суток; МНО ≤ 1,5"],lp:["12 ч","12 ч","24 ч"],lt:["12 ч","12 ч","24 ч"],h:["1 ч","4 ч","4 ч"]};return [t[d]?t[d][j]+(k<50&&d!=="w"&&d!=="h"?"; проверить накопление":""):"Не указано в таблице 2","Индивидуально"];}
if(i===2){if(low)return ["Рутинная отмена не требуется","Не применимо, если терапия не прерывалась"];if(d==="d"&&g===null)return ["Требуется рСКФ (eGFR)","После уточнения функции почек"];return [{a:"Последняя доза вечером за 2 дня",r:"За 2 дня",d:g<50?"Последняя доза за 3 дня":"Последняя доза вечером за 2 дня",e:"За 2 дня",w:"За 5 дней",lp:"12 ч",lt:"24 ч",h:"4–6 ч"}[d],oral||d==="lt"?"Через 1 день":d==="h"?"6 ч":"Вечером в день процедуры"];}
if(!oral)return ["Для этого препарата нужна отдельная схема","См. первоисточник"];
if(r==="М")return ["Возможно продолжение или минимальное прерывание","По гемостазу и типу процедуры"];
if(i===5)return [d==="d"&&k<50?(high?"4 дня":"2 дня"):(high?"2 дня":"1 день"),high?"48–72 ч":"Не ранее 24 ч"];
return [d==="d"?(k>=80?(high?"48 ч":"24 ч"):k>=50?(high?"72 ч":"36 ч"):(high?"96 ч":"48 ч")):k<30?(high?"Не менее 48 ч":"Не менее 36 ч"):(high?"Не менее 48 ч":"Обычно 24 ч"),high?"48–72 ч при высоком послеоперационном риске":"По гемостазу; см. схему документа"];
}
function el(tag,txt,cls){const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n;}
$("type").addEventListener("change",updateType);$("drug").addEventListener("change",updateDrug);
["procedure","crcl","gfr"].forEach(x=>$(x).addEventListener("input",clear));
$("form").addEventListener("submit",e=>{e.preventDefault();clear();if(!$("form").reportValidity())return;
const p=procedures[Number($("procedure").value)], d=$("drug").value,k=Number($("crcl").value),g=$("gfr").value===""?null:Number($("gfr").value);
if(!p||!Number.isFinite(k)||k<=0||k>250||(d==="d"&&g!==null&&(!Number.isFinite(g)||g<=0||g>250)))return;
const out=$("results");out.hidden=false;out.append(el("h3","Сравнение рекомендаций"),el("p",p[1]+" · "+drugs.find(x=>x[0]===d)[1]+" · КК "+k+" мл/мин"));
societies.forEach(([name,id],i)=>{const r=p[2][i],card=el("article",null,"peri-result");card.append(el("h4",name));const src=document.querySelector("#"+id+" a[href^='http']");const link=el("a","Первоисточник ↗");if(src){link.href=src.href;link.target="_blank";link.rel="noopener noreferrer";}else{link.href="#"+id;link.textContent="Раздел рекомендаций";}
if(r){const ans=result(i,r,d,k,g);card.append(el("p",riskNames[r]+" риск", "peri-risk "+(r==="В"?"high":r==="У"||r==="НУ"?"mid":"low")),el("p","До вмешательства: "+ans[0]),el("p","После вмешательства при гемостазе: "+ans[1]));if((i===3&&p[0]==="o"&&p[1]==="Грыжесечение")||(i===3&&p[1]==="Резекция ободочной кишки")||(i===3&&p[1]==="Лапароскопическая холецистэктомия"))card.append(el("p","EHRA: соответствие общей категории абдоминальной хирургии, не отдельная позиция.","peri-small"));const copy=el("button","Копировать");copy.type="button";copy.className="peri-copy";copy.addEventListener("click",async()=>{const t=name+". "+p[1]+". "+riskNames[r]+" риск. "+drugs.find(x=>x[0]===d)[1]+". КК "+k+" мл/мин. Справочный интервал: "+ans[0]+". Возобновление: "+ans[1]+". Демонстрационные данные, требуют сверки. "+link.href;try{await navigator.clipboard.writeText(t);copy.textContent="Скопировано";}catch{copy.textContent="Не удалось скопировать";}});card.append(link,copy);}else{card.append(el("p","Прямое соответствие в используемом перечне не установлено. Расчёт не выполняется."),link);}out.append(card);});
out.append(el("p","Демонстрационная версия: не использовать как самостоятельное основание для отмены или назначения терапии. Сверяйте интервалы и классификацию с оригинальными документами.","peri-small"));
});
updateType();updateDrug();
})();