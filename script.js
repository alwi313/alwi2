// Interaksi sederhana: tombol untuk membuka modal foto dan klik pada foto untuk membuka
const photoBox = document.getElementById('photoBox');
const modal = document.getElementById('modal');
const toggleBtn = document.getElementById('toggleBtn');
const closeModal = document.getElementById('closeModal');


function openModal(){
modal.setAttribute('aria-hidden','false');
}
function close(){
modal.setAttribute('aria-hidden','true');
}


if(toggleBtn){
toggleBtn.addEventListener('click', openModal);
}
if(photoBox){
photoBox.addEventListener('click', openModal);
}
if(closeModal){
closeModal.addEventListener('click', close);
}


// tutup bila klik di luar content modal
modal.addEventListener('click', (e)=>{
if(e.target === modal) close();
});


// optional: tekan Escape untuk menutup
window.addEventListener('keydown', (e)=>{
if(e.key === 'Escape') close();
});