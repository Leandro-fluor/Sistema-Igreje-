const eventos=[];
function addEvento(){
 const n=document.getElementById('eventoNome').value;
 const d=document.getElementById('eventoData').value;
 if(!n||!d){alert('Preencha todos os campos');return;}
 eventos.push({nome:n,data:d});
 render();
}
function render(){
 const ul=document.getElementById('listaEventos'); ul.innerHTML='';
 eventos.forEach(e=>{
  const li=document.createElement('li'); li.textContent=`${e.nome} — ${e.data}`;
  ul.appendChild(li);
 });
}
