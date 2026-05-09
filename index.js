document.getElementById('submit-btn').addEventListener('click', async function fetchColors(e) {
    e.preventDefault()

    const colorSection = document.querySelector('.colors')
    const colorCodesSection = document.querySelector(".color-codes")
    const formElement = document.getElementById('form-data')
    const formData = new FormData(formElement)
    const userColor = formData.get('colorWheel')
    const userMode = formData.get('colorScheme')

    console.log(userColor)
    console.log(userMode)

    const response = await fetch(`https://www.thecolorapi.com/scheme?hex=${userColor.slice(1)}&format=json&mode=${userMode}&count=6`, {
        method: "GET"
    })

    const data = await response.json()
    let index = 0
    let colorCodes = ''


    for (const child of colorSection.children) {
        console.log(`'${data.colors[index].hex.value}'`)
        colorCodes += `<p>${data.colors[index].hex.value}</p>`
        child.style.background = `${data.colors[index].hex.value}`
        index++
    }

    colorCodesSection.innerHTML = colorCodes
    
})





