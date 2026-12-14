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
document.querySelector("#rights").onclick = () => {
  document.querySelector("#prawa").open = true
}
function link(id, url) {
  const item = document.getElementById(id)
  if (!URL.canParse(url) || new URL(url).protocol !== "https:") return
  item.href = url
  item.hidden = false
}
if (typeof brandEmail === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brandEmail)) {
  const email = document.querySelector("#email")
  email.href = "mailto:" + brandEmail
  email.textContent = "Kontakt i reklamacje • " + brandEmail
  email.hidden = false
}
if (typeof sellerDetails === "string" && sellerDetails.trim()) {
  const seller = document.querySelector("#seller")
  seller.textContent = sellerDetails
  seller.hidden = false
}
if (typeof termsUrl === "string" && termsUrl) link("terms", termsUrl)
if (typeof privacyUrl === "string" && privacyUrl) link("privacy", privacyUrl)
const target = typeof checkoutUrl === "string" && /^https:\/\/(?:[a-z0-9-]+\.)*naffy\.io\/[^\s]+$/i.test(checkoutUrl) ? checkoutUrl : ""
document.querySelectorAll(".demo").forEach(label => label.hidden = Boolean(target))
document.querySelectorAll(".buy").forEach(button => {
  button.onclick = () => target ? location.assign(target) : show()
})
