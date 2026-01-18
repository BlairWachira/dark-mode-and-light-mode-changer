function dark_mode() {
  document.body.classList.toggle("dark-mode")
  let head = document.getElementById("h1_id")
  let button_text = document.getElementById("button_id")
  if (document.body.classList.contains("dark-mode")) {
    head.innerHTML = "Dark-Mode"
    button_text.innerText = "dark on 🌑"
  }
  else {
    head.innerHTML = "Light-Mode"
    button_text.innerText = "light on ☀️"
  }

}