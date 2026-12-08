const form = document.querySelector('#project form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const summary = [
    'Gorilla Guttering — Project Summary',
    '',
    'Project ZIP: ' + fields.get('zip'),
    'Scope: ' + fields.get('scope'),
    'Notes: ' + (fields.get('notes').trim() || 'None provided'),
    '',
    'Bring this summary to your gutter estimate.',
  ].join('\n');
  const url = URL.createObjectURL(new Blob([summary], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'gorilla-guttering-project.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  form.querySelector('.status').textContent = 'Your project summary is ready. Check your downloads.';
});
