var LernProg = window.LernProg || (window.LernProg = {});

LernProg.createExamplesModal = function(onSelectExample) {
  const i18n = LernProg.i18n;
  
  const modal = document.createElement('div');
  modal.className = 'examples-modal';
  modal.innerHTML = `
    <div class="examples-modal-content">
      <div class="examples-modal-header">
        <h3>${i18n.t('examplesModalTitle')}</h3>
        <button class="examples-modal-close" aria-label="Close">&times;</button>
      </div>
      <div class="examples-modal-body">
        <div class="examples-list" id="examples-list">
          <p class="examples-loading">${i18n.t('examplesModalTitle')}...</p>
        </div>
        <div class="examples-separator"></div>
        <div class="examples-upload">
          <button id="examples-upload-btn" class="examples-upload-btn">
            ${i18n.t('uploadOwn')}
          </button>
          <input id="examples-upload-input" type="file" accept="application/json" hidden />
        </div>
      </div>
    </div>
  `;

  const closeBtn = modal.querySelector('.examples-modal-close');
  const uploadBtn = modal.querySelector('#examples-upload-btn');
  const uploadInput = modal.querySelector('#examples-upload-input');
  const examplesList = modal.querySelector('#examples-list');

  function closeModal() {
    modal.remove();
    document.removeEventListener('keydown', handleEscape);
  }

  function handleEscape(e) {
    if (e.key === 'Escape') closeModal();
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  uploadBtn.addEventListener('click', () => uploadInput.click());
  uploadInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          onSelectExample(data);
          closeModal();
        } catch (error) {
          alert('JSON ' + i18n.t('examplesLoadingError'));
        }
      };
      reader.readAsText(file);
    }
  });

  document.addEventListener('keydown', handleEscape);

  // Load examples from server
  fetch('/examples-list')
    .then(r => r.json())
    .then(examples => {
      if (!examples || examples.length === 0) {
        examplesList.innerHTML = `<p class="examples-empty">${i18n.t('noExamples')}</p>`;
        return;
      }

      examplesList.innerHTML = examples
        .map(ex => `
          <button class="examples-item" data-filename="${ex.filename}">
            <span class="examples-name">${ex.name}</span>
          </button>
        `)
        .join('');

      examplesList.querySelectorAll('.examples-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const filename = btn.dataset.filename;
          fetch(`/examples/${filename}`)
            .then(r => r.json())
            .then(data => {
              onSelectExample(data);
              closeModal();
            })
            .catch(() => alert(i18n.t('examplesLoadingError')));
        });
      });
    })
    .catch(() => {
      examplesList.innerHTML = `<p class="examples-error">${i18n.t('examplesLoadingError')}</p>`;
    });

  return modal;
};
