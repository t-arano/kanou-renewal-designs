'use strict';
function revealHash(){let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}const el=document.getElementById(id);if(el&&el.matches('details')){el.open=true;el.scrollIntoView({block:'start'});}}
window.addEventListener('hashchange',revealHash);revealHash();
const articleSearch=document.querySelector('[data-article-search]');if(articleSearch){articleSearch.addEventListener('input',()=>{let n=0;document.querySelectorAll('[data-article-list] article').forEach(a=>{a.hidden=!a.textContent.includes(articleSearch.value.trim());if(!a.hidden)n++});document.querySelector('[data-article-count]').textContent=n+'件の記事を表示しています。';});}
const voiceSearch=document.querySelector('[data-voice-search]');if(voiceSearch){voiceSearch.addEventListener('input',()=>{let n=0;document.querySelectorAll('.family-letter').forEach(a=>{a.hidden=!a.textContent.includes(voiceSearch.value.trim());if(!a.hidden)n++});document.querySelector('[data-voice-count]').textContent=n+'件のお声を表示しています。';});}
document.querySelectorAll('[data-news-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-news-filter]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));let n=0;document.querySelectorAll('[data-article-list="news"] article').forEach(a=>{a.hidden=b.dataset.newsFilter!=='すべて'&&a.dataset.articleCategory!==b.dataset.newsFilter;if(!a.hidden)n++});document.querySelector('[data-article-count]').textContent=n+'件のお知らせを表示しています。';}));
if(new URLSearchParams(location.search).get('hall')==='seien'){const s=document.querySelector('select[name="ご希望の会館"]');if(s)s.value='箕面市立聖苑';}

// Carry the municipal hall choice into the consultation preview.
if (new URLSearchParams(location.search).get('hall') === 'seien') {
    const hall = document.querySelector('select[name="ご希望の会館"]');
    if (hall) hall.value = '箕面市立聖苑';
}
