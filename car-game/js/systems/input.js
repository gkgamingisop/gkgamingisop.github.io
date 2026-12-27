export const keys = {};

export function initInput(openMenu) {
  const keymap = {
    ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down',
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right',
    Space: 'brake'
  };

  addEventListener('keydown', event => {
    if (event.code === 'KeyM') {
      openMenu();
      return;
    }
    if (keymap[event.code]) {
      keys[keymap[event.code]] = true;
      event.preventDefault();
    }
  });

  addEventListener('keyup', event => {
    if (keymap[event.code]) keys[keymap[event.code]] = false;
  });

  document.querySelectorAll('[data-key]').forEach(button => {
    const key = button.dataset.key;
    button.addEventListener('pointerdown', event => {
      event.preventDefault();
      keys[key] = true;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(type => {
      button.addEventListener(type, () => keys[key] = false);
    });
  });
}
