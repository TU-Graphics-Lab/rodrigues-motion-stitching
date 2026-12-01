document.querySelectorAll('[data-video]').forEach((select) => {
  select.addEventListener('change', () => {
    document.getElementById(select.dataset.video).playbackRate = Number(select.value);
  });
});
