const legacy = document.querySelector("#legacy");
const oms = document.querySelector("#oms");
const output = document.querySelector("output");
const reset = document.querySelector("button");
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
