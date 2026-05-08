document.querySelector('button').addEventListener('click', fetchColors)
const colorSection = document.querySelector('.colors')

const formElement =  document.getElementById('form-data')
const formData = new FormData(formElement)
const userColor = formData.get('colorWheel')
const userMode = formData.get('colorScheme')


async function fetchColors() {
    const response = await fetch(`https://www.thecolorapi.com/scheme?hex=0047AB&rgb=0,71,171&hsl=215,100%,34%&cmyk=100,58,0,33&format=json&mode=${userMode}&count=6`, {
        method: "GET"
    })

    const data = await response.json()
    let index = 0
    
    
    for (const child of colorSection.children) {
        console.log(`'${data.colors[index].hex.value}'`)
        child.style.background = `${data.colors[index].hex.value}`
        index++
    }



}

