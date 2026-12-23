const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const setMenu = open => { navigation.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); };
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); } });
const projects = [
  {title:'SafeSOS',category:'NLP / Mobile application',description:'AI-Based Women Safety Application',features:['AI-powered mobile app sending SOS alerts with live location, audio and video.','Voice distress detection using NLP techniques for hands-free emergency activation.','Emergency alert system activated by a power button press.'],tech:['Python','NLP','Android']},
  {title:'AI-Driven Freelancing Platform',category:'Machine learning / Web platform',description:'Intelligent Job Matching',features:['Intelligent platform using machine learning for automated job–freelancer matching.','Recommendation engine based on user skills and profile data.','AI-based skill analysis for efficient project allocation.'],tech:['ML','React.js','Firebase']},
  {title:'Q-SAGE AI',category:'Generative AI / Education',description:'Automated Question Paper and Question Bank Generator',features:['Intelligent system generating exam questions from syllabus documents.','Bloom’s Taxonomy Level and CO mapping for difficulty classification.','Analytics module for duplication detection.'],tech:['LLM','RAG','Python']},
  {title:'QR Photo Finder',category:'Computer vision / Photo retrieval',description:'Smart Event Photo Retrieval System',features:['Scan a QR code and upload a selfie to retrieve matching photos.','Intelligent face recognition to search through event galleries.','Instant photo downloads for event attendees.'],tech:['Computer Vision','AI','Node.js']}
];
const dialog = document.querySelector('#project-dialog');
let lastOpener;
function openProject(index, opener) {
  const project = projects[index]; if (!project) return;
  lastOpener = opener;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-category').textContent = project.category;
  document.querySelector('#dialog-description').textContent = project.description;
  document.querySelector('#dialog-features').replaceChildren(...project.features.map(text => { const li=document.createElement('li'); li.textContent=text; return li; }));
  document.querySelector('#dialog-tech').replaceChildren(...project.tech.map(text => { const chip=document.createElement('span');chip.textContent=text;return chip; }));
  dialog.showModal(); document.body.classList.add('modal-open');
}
document.querySelectorAll('.project-visual').forEach(button => button.addEventListener('click', () => openProject(Number(button.closest('.project').dataset.project), button)));
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => openProject(Number(button.dataset.open), button)));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{ const r=dialog.getBoundingClientRect();if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close(); });
dialog.addEventListener('close',()=>{ document.body.classList.remove('modal-open');lastOpener?.focus(); });
if ('IntersectionObserver' in window) {
  const sections = new IntersectionObserver(entries => { for (const entry of entries) if(entry.isIntersecting) navigation.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash===`#${entry.target.id}`)); },{rootMargin:'-15% 0px -55% 0px'});
  document.querySelectorAll('main > section[id]').forEach(section=>sections.observe(section));
}
// The content and CSS sculpture work independently of WebGL and this lazy module.
import('./scene.js').then(({initScene})=>initScene()).catch(()=>{
  document.querySelector('#scene-instructions').textContent='Connected intelligence / orbital study';
  document.querySelector('#scene').removeAttribute('tabindex');
});
