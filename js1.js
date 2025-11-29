
let a=document.querySelector('input')
let adbtn=document.querySelector('button')

async function clickCity() {
    let textInput = a.value
    if(!textInput){
        alert( 'введите название горада' )
    }
    else{
        let result = await back ( textInput )
        renderCity( result )
    }
    a.value = ''
}
adbtn.addEventListener('click', clickCity )





