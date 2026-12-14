const dialog = document.querySelector("dialog")
const preview = dialog.querySelector("img")
const demo = dialog.querySelector("section")
function show(image) {
  preview.hidden = !image
  demo.hidden = Boolean(image)
  if (image) {
    preview.src = image.src
    preview.alt = image.alt
  }
  dialog.setAttribute("aria-label", image ? image.alt : "Wersja demonstracyjna")
  dialog.showModal()
  dialog.scrollTop = 0
}
document.querySelectorAll(".gallery button").forEach(button => {
  button.onclick = () => show(button.querySelector("img"))
})
dialog.querySelector("button").onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target === dialog) dialog.close()
}
if (typeof checkoutUrl === "string" && /^https:\/\/[^/\s]+/.test(checkoutUrl)) {
  document.querySelectorAll(".demo").forEach(label => label.hidden = true)
  document.querySelectorAll(".buy").forEach(button => {
    button.onclick = () => location.assign(checkoutUrl)
  })
} else {
  document.querySelectorAll(".buy").forEach(button => button.onclick = () => show())
}
