const BarIcon = document.querySelector('.barLogo')
const Menue = document.querySelector('.ulll')
const Ximg = document.querySelector('.Ximg')



BarIcon.addEventListener('click', () => {
    BarIcon.classList.toggle('manue-open')
    Menue.classList.toggle('Menu')
})

Ximg.addEventListener('click', () => {
    BarIcon.classList.remove('manue-open')
    BarIcon.classList.remove('Menu')
    BarIcon.classList.toggle('Menu2')
    // BarIcon.style.cssText=`display: none;`
    Menue.classList.toggle('Menu')
})
