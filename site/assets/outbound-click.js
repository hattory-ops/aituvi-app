(function(){
"use strict";
var g=function(n,p){if(typeof gtag==="function")gtag("event",n,p)};
var last={};
function txt(el){return el?(el.textContent||"").trim():""}
document.addEventListener("click",function(e){
  var u=e.target.closest?e.target.closest("a[href]"):null;
  if(!u||!/^https?:\/\//.test(u.href))return;
  if(u.hostname==="aituvi.app")return;
  var now=Date.now(),key=u.href;
  if(last[key]&&now-last[key]<1500)return;
  last[key]=now;
  var pl="other";
  try{var sp=new URL(u.href).searchParams;pl=u.getAttribute("data-l2-pl")||sp.get("utm_content")||sp.get("af_adset")||"other"}catch(_){}
  var t=u.hostname.indexOf("thaiam.onelink.me")>-1?"onelink":(u.hostname.indexOf("apps.apple.com")>-1?"app_store":(u.hostname.indexOf("play.google.com")>-1?"google_play":"web"));
  var row=u.closest("tr[data-name]"),rev=u.closest("details.review");
  var isTAUrl=/thaiam\.onelink\.me|thaiam\.vn|id1150954869|com\.h2lab\.thaiam/i.test(u.href);
  var an=u.getAttribute("data-app")||(isTAUrl?"Thái Âm":(row?row.getAttribute("data-name"):(rev?txt(rev.querySelector(".appname")).replace("ĐÃ TẠM DỪNG","").trim():"")));
  if(!an){var map={"thaiam.vn":"Thái Âm","thaiam.onelink.me":"Thái Âm","tuvicohoc.vn":"Tử Vi Cổ Học","antuvi.vn":"Antuvi.vn","aituvi.com":"AItuvi"};
    an=map[u.hostname]||txt(u).replace(/^(Dùng thử|Xem|Mở|Hoặc|Tải)\s+/,"").replace(/\s*\(\d[\d.]\/5\)$/,"").replace(/\s*→$/,"")||u.hostname}
  var isTA=isTAUrl||u.getAttribute("data-app")==="Thái Âm"||an.indexOf("Thái Âm")===0||an.indexOf("Tử Vi Thái Âm")===0;
  g("outbound_cta_click",{app_name:an,placement:pl,destination_url:u.href,link_type:t,transport_type:"beacon"});
  if(isTA)g("outbound_click_thaiam",{cta_position:pl,target_url:u.href,platform:t,transport_type:"beacon"});
  else g("outbound_click_other_app",{app_name:an,cta_position:pl,target_url:u.href,platform:t,transport_type:"beacon"});
});
})();
