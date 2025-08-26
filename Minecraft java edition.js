
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
   count += 1
   countEl.innerText = count
}

function save() {
   console.log(count)
   let print_save = document.getElementById("printsave-el")
   print_save.innerText = print_save.innerText + " - " + count
   count = 0
   countEl.innerText = count
}
