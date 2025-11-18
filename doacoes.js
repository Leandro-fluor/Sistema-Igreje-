const doacoes=[];
function addDoacao(){
 const n=document.getElementById('doador').value;
 const v=document.getElementById('valor').value;
 if(!n||!v){alert('Preencha todos os campos');return;}
 doacoes.push({nome:n,valor:v});
 render();
}
function render(){
 const ul=document.getElementById('listaDoacoes'); ul.innerHTML='';
 doacoes.forEach(d=>{
  const li=document.createElement('li'); li.textContent=`${d.nome} — R$ ${d.valor}`;
  ul.appendChild(li);
 });
}
