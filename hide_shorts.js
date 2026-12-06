// 検索結果の絞り込みボタン「ショート」は文字でしか見分けられないので、JS で隠す
const SHORTS_LABELS = new Set(["ショート", "Shorts"]);

function hideShortsChips() {
	for (const chip of document.querySelectorAll("yt-chip-cloud-chip-renderer")) {
		if (SHORTS_LABELS.has(chip.textContent.trim())) chip.style.display = "none";
	}
}

new MutationObserver(hideShortsChips).observe(document.documentElement, {
	childList: true,
	subtree: true,
});
