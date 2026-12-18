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
    const option = enquiry.selectedOptions[0];
    const fee = document.querySelector('#contact-fee');
    fee.textContent = option.dataset.price ? 'Indicative fee · ' + option.dataset.price : 'Contact Intervene';
    if (option.dataset.price) {
      if (option.value === 'assessment') {
        const mark = document.createElement('span');
        mark.className = 'agda-reg';
        mark.textContent = '®';
        title.replaceChildren('AGDA', mark, ' Assessment');
      } else {
        title.textContent = option.textContent;
      }
      intro.textContent = option.dataset.purpose + ' We’ll confirm scope, fee and timing before you commit.';
    }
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
    const requestLine = enquiry.selectedOptions[0].dataset.price
      ? 'Please contact me to discuss scope, fees and availability for the ' + subject + '.' : '';
    copy.textContent = ['Subject: ' + subject, requestLine, org, question].filter(Boolean).join('\n\n');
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
