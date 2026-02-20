// Grab the shared modal overlay and all panel triggers.
const overlay = document.getElementById('modal-overlay');
const panelTriggers = document.querySelectorAll('[data-panel-target]');
const closeButtons = document.querySelectorAll('[data-close-panel]');
const panels = document.querySelectorAll('.modal-panel');

/**
 * Opens a chosen panel by id, then activates the dark overlay.
 * @param {string} panelId - The id of the panel to open.
 */
function openPanel(panelId) {
  // Hide all panels first so only one appears at a time.
  panels.forEach((panel) => panel.classList.remove('visible'));

  const activePanel = document.getElementById(panelId);
  if (!activePanel) return;

  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  activePanel.classList.add('visible');
}

/**
 * Closes all panels and turns off the overlay.
 */
function closePanels() {
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  panels.forEach((panel) => panel.classList.remove('visible'));
}

// Open a panel whenever a nav button/card with a target is clicked.
panelTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const targetId = trigger.getAttribute('data-panel-target');
    if (targetId) openPanel(targetId);
  });

  // Keyboard support: open card panels with Enter key.
  trigger.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      const targetId = trigger.getAttribute('data-panel-target');
      if (targetId) openPanel(targetId);
    }
  });
});

// Every close button inside modals closes the active panel.
closeButtons.forEach((button) => button.addEventListener('click', closePanels));

// Clicking outside a panel (on overlay background) should close the modal.
overlay.addEventListener('click', (event) => {
  if (event.target === overlay) closePanels();
});

// Escape key support for quick closing.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePanels();
});
