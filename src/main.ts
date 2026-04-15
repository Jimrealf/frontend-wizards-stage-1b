const timeEl = document.querySelector<HTMLTimeElement>('[data-testid="test-user-time"]')!;

function updateEpoch(): void {
  timeEl.textContent = String(Date.now());
}

updateEpoch();
setInterval(updateEpoch, 1000);
