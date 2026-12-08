'use strict';
const translations = {
 en: {official:'Official website',eyebrow:'ORIGINAL ANIMATED STORIES',head1:'Mistakes that',head2:'shaped history.',intro:'One wrong decision can change the course of history. From ancient civilizations to space exploration, we uncover what went wrong, why it happened and what came next.',watch:'Explore our channels ↓',channels:'Our official channels',channelsNote:'One brand. Two languages.',contactLabel:'GET IN TOUCH',contact:'Business & collaboration',contactText:'For partnerships, sponsorships and business inquiries.',copy:'Copy email',copied:'Email copied.',failed:'Please select and copy the email address.',footer:'Official channels only.',title:'History Mistakes — Official website',alt:'History Mistakes — a butterfly connects historical eras and their consequences'},
 ru: {official:'Официальный сайт',eyebrow:'ОРИГИНАЛЬНЫЕ АНИМАЦИОННЫЕ ИСТОРИИ',head1:'Ошибки, изменившие',head2:'историю.',intro:'Одно неверное решение может изменить ход истории. От древних цивилизаций до космических миссий — разбираемся, что пошло не так, почему это произошло и к чему привело.',watch:'Наши каналы ↓',channels:'Официальные каналы',channelsNote:'Один бренд. Два языка.',contactLabel:'СВЯЗАТЬСЯ С НАМИ',contact:'Реклама и сотрудничество',contactText:'Для партнёрства, рекламных интеграций и деловых предложений.',copy:'Копировать почту',copied:'Почта скопирована.',failed:'Выделите и скопируйте адрес почты вручную.',footer:'Только официальные каналы.',title:'Ошибки истории — Официальный сайт',alt:'Ошибки истории — бабочка объединяет исторические эпохи и последствия решений'}
};
let lang='en';
try { const stored=localStorage.getItem('hm-language'); lang=stored==='ru'||stored==='en'?stored:(navigator.language.toLowerCase().startsWith('ru')?'ru':'en'); } catch {lang=navigator.language.toLowerCase().startsWith('ru')?'ru':'en';}
const urlLang = new URLSearchParams(window.location.search).get('lang');
if (urlLang === 'ru' || urlLang === 'en') lang = urlLang;

const hero=document.getElementById('hero-image');
function setLanguage(next){
 lang=next==='ru'?'ru':'en';const t=translations[lang];
 document.documentElement.lang=lang;document.title=t.title;
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t[el.dataset.i18n];});
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
 hero.src=`banner-${lang}.webp`;hero.alt=t.alt;
 document.getElementById('status').textContent='';
 try{localStorage.setItem('hm-language',lang)}catch{}
}
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>setLanguage(el.dataset.lang)));
document.getElementById('copy-email').addEventListener('click',async()=>{
 const email=document.getElementById('email').textContent;const status=document.getElementById('status');
 try{if(!navigator.clipboard)throw Error('clipboard unavailable');await navigator.clipboard.writeText(email);status.textContent=translations[lang].copied;}
 catch{const range=document.createRange();range.selectNodeContents(document.getElementById('email'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent=translations[lang].failed;}
});
document.getElementById('year').textContent=new Date().getFullYear();setLanguage(lang);
