(function () {
  var categories = Array.prototype.slice.call(document.querySelectorAll('.category'));
  var selectedType = document.getElementById('feedback-type');
  var labelText = document.getElementById('message-label').firstChild;
  var message = document.getElementById('message');
  var count = document.getElementById('char-count');
  var form = document.getElementById('feedback-form');
  var result = document.getElementById('form-result');

  var prompts = {
    suggestion: { label: 'Your suggestion', placeholder: 'Write your note here…' },
    complaint: { label: 'Your complaint', placeholder: 'What happened, and what would help?' },
    praise: { label: 'Your praise', placeholder: 'Who or what would you like to recognise?' }
  };

  categories.forEach(function (button) {
    button.addEventListener('click', function () {
      categories.forEach(function (item) {
        var active = item === button;
        item.classList.toggle('is-selected', active);
        item.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      selectedType.value = button.dataset.type;
      labelText.nodeValue = prompts[selectedType.value].label + ' ';
      message.placeholder = prompts[selectedType.value].placeholder;
      result.hidden = true;
    });
  });

  message.addEventListener('input', function () {
    count.textContent = String(message.value.length);
  });

  form.addEventListener('input', function () {
    if (!result.hidden) result.hidden = true;
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    result.textContent = 'Thanks for sharing. This is a prototype, so your note has not been sent or saved.';
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }
}());
