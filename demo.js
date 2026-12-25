const legacy = document.querySelector("#legacy");
const oms = document.querySelector("#oms");
const output = document.querySelector("#migration output");
const reset = document.querySelector("#migration button");
for (const [source, target, direction] of [
  [legacy, oms, "Smart Membership → OMS"],
  [oms, legacy, "OMS → Smart Membership"],
]) {
  source.disabled = false;
  source.selectedIndex = 0;
  source.addEventListener("change", () => {
    target.value = source.value;
    output.textContent = direction + " · Both show " + source.value + ".";
  });
}
reset.disabled = false;
reset.addEventListener("click", () => {
  legacy.selectedIndex = oms.selectedIndex = 0;
  output.textContent = "Both systems show Registered.";
});

const publishing = document.querySelector("#publishing");
const visibility = publishing.querySelector("#visibility");
const language = publishing.querySelector("#language");
const sample = {
  en: [
    "No published news yet",
    "Weekend art workshop",
    "Join us on Saturday to sketch the waterfront.",
  ],
  "zh-HK": ["暫無已發布的消息", "週末繪畫工作坊", "星期六一起到海旁寫生。"],
};
function previewArticle() {
  const [empty, title, description] = sample[language.value];
  const published = visibility.value === "Published";
  publishing.querySelector('[role="status"]').lang = language.value;
  publishing.querySelector("#article").textContent = published ? title : empty;
  publishing.querySelector("#copy").textContent = published ? description : "";
}
publishing.addEventListener("change", previewArticle);
publishing.hidden = false;
previewArticle();
