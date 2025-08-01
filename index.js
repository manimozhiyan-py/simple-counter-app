let counter = Number(document.getElementById("count-el").innerText)
let dash = '  -  '

function increment() {
    counter += 1
    document.getElementById("count-el").innerText = counter
}

function save() {
    document.getElementById('save-el').textContent += (counter + dash)
    document.getElementById("count-el").textContent = 0
    counter = 0
}