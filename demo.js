const appearance = document.querySelector('#appearance');
const stored = () => { try { return localStorage.getItem('intervene-demo-theme') || 'system'; } catch { return 'system'; } };
if (appearance) { appearance.value = stored(); appearance.addEventListener('change', () => { const v = appearance.value; if (v === 'system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = v; try { if (v === 'system') localStorage.removeItem('intervene-demo-theme'); else localStorage.setItem('intervene-demo-theme',v); } catch {} }); }

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const compact = matchMedia('(max-width: 767px)');
function setMenu(open) {
  menu.hidden = !compact.matches;
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
  navigation.hidden = compact.matches && !open;
}
setMenu(false);
compact.addEventListener('change', () => setMenu(false));
menu.addEventListener('click', () => setMenu(navigation.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !navigation.hidden) {
    setMenu(false);
    menu.focus();
  }
});

const enquiry = document.querySelector('#enquiry');
if (enquiry) {
  const params = new URLSearchParams(location.search);
  const request = params.get('enquiry') || params.get('starting_point');
  const title = document.querySelector('#contact-title');
  const intro = document.querySelector('#contact-intro');
  const help = document.querySelector('#contact-help');
  const prompt = document.querySelector('#contact-prompt');
  const preview = document.querySelector('#enquiry-preview');
  const copy = document.querySelector('#enquiry-copy');
  const status = document.querySelector('#enquiry-status');
  const general = [title.textContent, intro.textContent, help.textContent, prompt.textContent];
  const routes = {
    commercial: general,
    check: ['Discuss an Authority Check', general[1], 'Which system is involved? Tell us where authority or out-of-hours cover is uncertain.', 'Who needs to be reachable? (optional)'],
    review: ['Discuss a readiness review', general[1], 'Tell us what you need to demonstrate and where the evidence may be incomplete.', 'What evidence do you need? (optional)'],
    assessment: ['Discuss a full assessment', general[1], 'Describe the decision and the consequence that makes timing critical.', 'What sets the time limit? (optional)'],
    network: ['Discuss the practitioner network', 'Bring a specific intervention question to the person accountable for a system.', 'Tell us about the decisions you encounter in your field. Leave out names and confidential details.', 'Area of practice (optional)'],
    academic: ['Ask about the study', 'Discuss the study design, a research question or a potential academic collaboration.', 'Describe the question or area of expertise you would like to discuss.', 'Research question (optional)'],
    research: ['Discuss a research partnership', 'Explore a funded study with Intervene.', 'Outline the question, the type of evidence that may be available and a possible funding route.', 'Proposed contribution (optional)'],
    licensing: ['Discuss licensing', 'Explore a specific institutional use of the methodology.', 'Tell us how you would use the methodology and in what setting.', 'Intended use (optional)']
  };
  if (Object.hasOwn(routes, request)) enquiry.value = request;
  function updateEnquiry() {
    [title.textContent, intro.textContent, help.textContent, prompt.textContent] = routes[enquiry.value];
    preview.hidden = true;
    status.textContent = '';
    copy.textContent = '';
  }
  updateEnquiry();
  enquiry.closest('fieldset').addEventListener('input', updateEnquiry);
  document.querySelector('#preview-enquiry').addEventListener('click', () => {
    const org = document.querySelector('#organisation').value.trim();
    const question = document.querySelector('#question').value.trim();
    const subject = enquiry.selectedOptions[0].textContent;
    copy.textContent = ['Subject: ' + subject, org, question].filter(Boolean).join('\n\n');
    preview.hidden = false;
    status.textContent = 'Preview prepared on this device. Nothing has been sent.';
    preview.scrollIntoView({ block: 'nearest' });
  });
  document.querySelector('#copy-enquiry').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.textContent);
      status.textContent = 'Enquiry copied. Nothing has been sent.';
    } catch {
      status.textContent = 'Select and copy the preview text. Nothing has been sent.';
    }
  });
}
document.querySelector('#print-proposition')?.addEventListener('click',()=>window.print());

document.querySelector('#copy-email')?.addEventListener('click', async () => {
  const status = document.querySelector('#email-status');
  try { await navigator.clipboard.writeText('hello@intervene.uk'); status.textContent = 'Email address copied. Nothing has been sent.'; }
  catch { status.textContent = 'Select and copy hello@intervene.uk. Nothing has been sent.'; }
});

// An illustrative dial. The three intervals have different origins and are read separately.
const dial = document.querySelector('.aperture canvas');
if (dial) {
  const readings = document.querySelectorAll('[data-reading]');
  const details = document.querySelectorAll('[data-detail]');
  const context = dial.getContext('2d');
  let current = 1;
  function draw() {
    if (!context) return;
    const style = getComputedStyle(dial);
    const ink = style.getPropertyValue('--ink');
    const gold = style.getPropertyValue('--gold');
    const turn = Math.PI * 2;
    const centre = dial.width / 2;
    context.resetTransform();
    context.clearRect(0, 0, dial.width, dial.height);
    context.translate(centre, centre);
    context.scale(centre / 250, centre / 250);
    context.rotate(-Math.PI / 2);
    // Fine graduated markings and an engraved, twisting outer ring.
    for (let i = 0; i < 240; i++) {
      context.save();
      context.rotate(turn * i / 240);
      context.strokeStyle = ink;
      context.lineWidth = i % 10 === 0 ? 1.35 : 0.6;
      context.globalAlpha = i % 10 === 0 ? 0.9 : 0.5;
      context.beginPath();
      context.moveTo(i % 10 === 0 ? 211 : 218, 0);
      context.lineTo(224, 0);
      context.stroke();
      context.restore();
    }
    // Each full turn represents one day. Longer waits fill the ring.
    const hours = [12 / 60, 6, 7 * 24][current];
    const phase = Math.min(hours / 24, 1);
    for (let i = 0; i < 320; i++) {
      const angle = i / 320 * turn;
      const lift = (1 + Math.sin(angle * 2 - 1.1)) / 2;
      context.save();
      context.rotate(angle);
      context.lineWidth = 1.25;
      context.strokeStyle = angle < turn * phase ? gold : ink;
      context.globalAlpha = 0.48 + lift * 0.52;
      context.beginPath();
      context.moveTo(124 + lift * 17, 0);
      context.bezierCurveTo(153, 18, 181 + 17 * lift, 35, 181 + 14 * lift, 73);
      context.stroke();
      context.restore();
    }
    context.strokeStyle = ink;
    context.globalAlpha = 0.28;
    context.lineWidth = 0.65;
    context.beginPath();
    context.arc(0, 0, 115, 0, turn);
    context.stroke();
    context.globalAlpha = 1;
    context.rotate(turn * phase);
    context.strokeStyle = gold;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(109, 0);
    context.lineTo(234, 0);
    context.stroke();
    context.fillStyle = gold;
    context.beginPath();
    context.arc(234, 0, 4, 0, turn);
    context.fill();
  }
  document.querySelectorAll('[data-step]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      current = (current + Number(button.dataset.step) + readings.length) % readings.length;
      readings.forEach((item, index) => {
        item.hidden = index !== current;
        details[index].hidden = index !== current;
      });
      draw();
    });
  });
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  draw();
}
