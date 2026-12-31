var map=L.map('map',{scrollWheelZoom:false,dragging:!L.Browser.mobile,zoomControl:false});
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',{attribution:'Tiles &copy; Esri',maxZoom:17,referrerPolicy:'strict-origin-when-cross-origin'}).addTo(map);
if(line)L.polyline(line,{color:'#c9443f',weight:2.5,opacity:.85}).addTo(map);
var sm=innerWidth<761;pts.forEach(function(p){var c=L.circleMarker([p[0],p[1]],{radius:7,color:'#fff',weight:3,fillColor:'#c9443f',fillOpacity:1}).addTo(map);if(!(sm&&p[4]))c.bindTooltip(p[2],{permanent:true,direction:p[3],offset:p[3]==='bottom'?[0,9]:p[3]==='top'?[0,-9]:[p[3]==='left'?-9:9,0],className:'pl'});});
map.fitBounds(pts.map(function(p){return[p[0],p[1]];}),{padding:innerWidth<761?[100,44]:[120,46]});
var cur=document.querySelector('nav [aria-current]'),ol=document.querySelector('nav ol');ol.scrollLeft=cur.offsetLeft-(ol.clientWidth-cur.offsetWidth)/2;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('video').forEach(function(v){v.onerror=function(){if(v.src!==v.dataset.alt)v.src=v.dataset.alt;};if(still){v.autoplay=false;v.pause();}});
