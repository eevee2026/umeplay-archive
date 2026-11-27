const $ = selector => document.querySelector(selector);
const pad = n => String(n).padStart(2,"0");
const groups = ["全部系列", ...new Set(catalog.map(item => item.series))];
let slide = 0, bookIndex = 0;
$(".logo img").src = brand.logo;
$(".tape").innerHTML = Array.from({length:8},()=>"<b>✳</b> UMEPLAY® <b>✳</b> GARMENT ARCHIVE <b>✳</b> 服装视觉档案").join(" ");
function makeButton(text, action, label) {
 const button = document.createElement("button");
 button.textContent = text;
 if(label) button.setAttribute("aria-label",label);
 button.onclick = action;
 return button;
}
function drawFilter(group) {
 const items = catalog.filter(item => group === groups[0] || item.series === group);
 $("#count").textContent = pad(items.length)+" 件单品";
 Array.from($("#filters").children).forEach(b=>b.setAttribute("aria-pressed", b.textContent===group));
 $("#cards").replaceChildren(...items.map(item=>{
  const card=makeButton("",()=>openDetail(item),item.title+" "+item.name+"，查看详情");
  card.className="card";
  const poster = item.series === "REVIVER";
  card.innerHTML='<span class="photo'+(poster?' poster':'')+'"><img loading="lazy" alt=""><span class="plus">+</span></span><span class="cardMeta"></span><strong></strong><small></small>';
  card.querySelector("img").src=item.images[0];
  if (item.series === "周边产品") card.querySelector(".photo").classList.add("merch");
  card.querySelector(".cardMeta").textContent=item.series+"  /  UMP–"+pad(catalog.indexOf(item)+1);
  card.querySelector("strong").textContent=item.title;
  card.querySelector("small").textContent=item.name;
  return card;
 }));
}
groups.forEach(group=>$("#filters").append(makeButton(group,()=>drawFilter(group))));
drawFilter(groups[0]);
function openDetail(item) {
 if($("#search").open) $("#search").close();
 const fileType = item.series === "周边产品" ? "OBJECT FILE" : "GARMENT FILE";
 $("#detailMeta").textContent=fileType+" / "+pad(catalog.indexOf(item)+1);
 $("#itemName").textContent=item.title;
 $("#itemChinese").textContent=item.name;
 $("#desc").textContent=item.description;
 $("#detailPic").classList.toggle("reviver", item.series === "REVIVER");
 $("#series").textContent=item.series;
 $("#color").textContent=item.color;
 const selectView = index => {
  $("#large").src=item.images[index];
  $("#large").alt=item.name+"，视图 "+(index+1);
  [...$("#views").children].forEach((b,i)=>b.setAttribute("aria-pressed",i===index));
 };
 $("#views").replaceChildren(...(item.images.length>1 ? item.images.map((url,i)=>{
  const b=makeButton("",()=>selectView(i),"查看图片 "+(i+1));
  const img=new Image(); img.src=url;img.alt=""; b.append(img); return b;
 }):[]));
 selectView(0); $("#detail").showModal();
}
function selectSlide(i) {
 slide=i; $("#cover").src=covers[i].image;$("#cover").alt=covers[i].name;
 $("#slideNum").textContent=pad(i+1)+" / "+pad(covers.length);
 [...$("#slides").children].forEach((b,n)=>b.setAttribute("aria-pressed",n===i));
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches) $("#cover").animate([{opacity:.5},{opacity:1}],{duration:320});
}
covers.forEach((c,i)=>$("#slides").append(makeButton("",()=>selectSlide(i),c.name)));
selectSlide(0);
function showBook(index) {
 bookIndex=(index+covers.length)%covers.length;
 $("#bookImg").src=covers[bookIndex].image;$("#bookImg").alt=covers[bookIndex].name;
 $("#bookTitle").textContent=pad(bookIndex+1)+" / "+covers[bookIndex].name;
}
$("#look").onclick=()=>{showBook(slide);$("#book").showModal()};
$("#prev").onclick=()=>showBook(bookIndex-1);
$("#next").onclick=()=>showBook(bookIndex+1);
function search() {
 const term=$("#query").value.trim().toLowerCase();
 const matches=catalog.filter(i=>[i.title,i.name,i.series,i.color].join(" ").toLowerCase().includes(term));
 $("#results").replaceChildren(...matches.map(item=>{
  const b=makeButton(item.title+" · "+item.name,()=>openDetail(item));
  const img=new Image();img.src=item.images[0];img.alt="";b.prepend(img);return b;
 }));
 if(!matches.length)$("#results").textContent="没有匹配的单品，请试试其他关键词。";
}
$("#searchOpen").onclick=()=>{$("#query").value="";search();$("#search").showModal();$("#query").focus()};
$("#query").oninput=search;
document.querySelectorAll("dialog").forEach(d=>{
 d.querySelector(".close").onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
});
