const input_cep = document.getElementById('input_cep')
const btn_cep = document.getElementById('btn-cep')
const resultado = document.getElementById('resultado')

const logradouro = document.getElementById('logradouro')
const bairro = document.getElementById('bairro')
const regiao = document.getElementById('regiao')
const estado = document.getElementById('estado')


/* fetch('https://viacep.com.br/ws/01001000/json/')
.then((res) => res.json())
//.then((res) => console.log(res))
//.then((data) => console.log(data))
.then((data) => {
    logradouro.innerText = data.logradouro
    bairro.innerText = data.bairro
    estado.innerText = data.estado    
    regiao.innerText = data.regiao
}) */

function buscarCEP(cep){
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
.then((res) => res.json())
//.then((res) => console.log(res))
//.then((data) => console.log(data))
.then((data) => {
    logradouro.innerText = data.logradouro
    bairro.innerText = data.bairro
    estado.innerText = data.estado    
    regiao.innerText = data.regiao
})

}

btn_cep.addEventListener('click', (e) => {
    e.preventDefault()
    buscarCEP(input_cep.value) 
})