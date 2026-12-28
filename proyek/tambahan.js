const form=document.querySelector('#batal')
const jawab=document.querySelector('#jawaban')
form.onsubmit=async e=>{
  e.preventDefault()
  const data=new FormData(form)
  const r=await fetch('/api/lamaran',{method:'DELETE',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({lowongan_id:Number(data.get('id')),hp:data.get('nomor')})})
  if(r.ok) location.reload()
  else jawab.textContent=(await r.json()).pesan
}
document.querySelector('#asisten').onclick=async()=>{
  const data=await (await fetch('/api/asisten')).json()
  jawab.textContent=data.pesan
}
