const revistas = [];
function cadastrarRevista(){
 const t=document.getElementById('titulo').value;
 const q=document.getElementById('qtd').value;
 if(!t||!q){alert('Preencha todos os campos');return;}
 revistas.push({titulo:t,quantidade:q});
 atualizar();
}
function atualizar(){
 const lista=document.getElementById('lista'); lista.innerHTML='';
 revistas.forEach(r=>{
  const li=document.createElement('li');
  li.textContent=`${r.titulo} — ${r.quantidade} unidades`;
  lista.appendChild(li);
 });
}
