const appearance = document.querySelector('#appearance');
const stored = () => { try { return localStorage.getItem('intervene-demo-theme') || 'system'; } catch { return 'system'; } };
if (appearance) { appearance.value = stored(); appearance.addEventListener('change', () => { const v = appearance.value; if (v === 'system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = v; try { if (v === 'system') localStorage.removeItem('intervene-demo-theme'); else localStorage.setItem('intervene-demo-theme',v); } catch {} }); }
const scenario = document.querySelector('#scenario');
if (scenario) scenario.addEventListener('change', () => { const times = scenario.value === 'late' ? [8,66,28,20] : [8,20,24,18]; let start=0; times.forEach((duration,i) => { document.querySelector(`[data-duration="${i}"]`).textContent = `${duration} units`; const bar=document.querySelector(`[data-bar="${i}"]`); bar.style.setProperty('--start',`${start/1.4}%`); bar.style.setProperty('--duration',`${duration/1.4}%`); start += duration; }); document.querySelector('#timing-result').textContent = scenario.value === 'late' ? 'Action takes effect at 122 of 100 illustrative units. The window has already closed. This constructed scenario illustrates delay in reaching authority.' : 'Action takes effect at 70 of 100 illustrative units. Being within the window alone does not establish that the action prevents harm.'; });
const routes={research:'Funded research partnership',commercial:'Commercial assessment',academic:'Academic collaboration',licensing:'Strategic licensing'};
const enquiry=document.querySelector('#enquiry');
if(enquiry) { const requested=new URLSearchParams(location.search).get('enquiry'); if(Object.hasOwn(routes,requested)) enquiry.value=requested;
 document.querySelector('#preview-enquiry').addEventListener('click',()=>{const org=document.querySelector('#organisation').value.trim();const question=document.querySelector('#question').value.trim();document.querySelector('#enquiry-copy').textContent=`Subject: ${routes[enquiry.value]}\n\nOrganisation: ${org || '[to be added]'}\n\n${question || '[system, research question or proposed contribution to be added]'}\n\nPrepared in the Intervene demonstration environment. This enquiry has not been sent.`;document.querySelector('#enquiry-preview').hidden=false;document.querySelector('#enquiry-status').textContent='Preview prepared on this device. Nothing has been sent.';});
 document.querySelector('#copy-enquiry').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.querySelector('#enquiry-copy').textContent);document.querySelector('#enquiry-status').textContent='Enquiry copied. Nothing has been sent.';}catch{document.querySelector('#enquiry-status').textContent='Copy is unavailable. Select and copy the preview text. Nothing has been sent.';}});
}
document.querySelector('#print-proposition')?.addEventListener('click',()=>window.print());

document.querySelector('#copy-email')?.addEventListener('click', async () => {
  const status = document.querySelector('#email-status');
  try { await navigator.clipboard.writeText('hello@intervene.uk'); status.textContent = 'Email address copied. Nothing has been sent.'; }
  catch { status.textContent = 'Select and copy hello@intervene.uk. Nothing has been sent.'; }
});
