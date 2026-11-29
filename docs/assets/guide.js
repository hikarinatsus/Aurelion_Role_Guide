"use strict";

document.addEventListener("click", async event => {
  const button = event.target.closest(".copy");
  if (!button || button.disabled) return;
  const code = button.parentElement.querySelector("code");
  const status = document.getElementById("copy-status");
  const label = button.querySelector("span");
  button.disabled = true;
  let copied = false;
  try {
    await navigator.clipboard.writeText(code.textContent);
    copied = true;
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(code);
    selection.removeAllRanges();
    selection.addRange(range);
    try { copied = document.execCommand("copy"); } catch { /* The text remains selected. */ }
    if (copied) selection.removeAllRanges();
  }
  label.textContent = copied ? "コピー済み" : "選択済み";
  status.textContent = copied ? "コピーしました。" : "コマンドを選択しました。端末のコピー操作を使ってください。";
  setTimeout(() => {
    label.textContent = "コピー";
    button.disabled = false;
  }, 1500);
});
