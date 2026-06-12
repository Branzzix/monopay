// Fungsi Salin nomor DANA
function copyDana(){
  let text = document.getElementById("dana").innerText;
  navigator.clipboard.writeText(text);
  showToast("Nomor DANA berhasil disalin");
}

// Fungsi Salin nomor GOPAY
function copyGopay(){
  let text = document.getElementById("gopay").innerText;
  navigator.clipboard.writeText(text);
  showToast("Nomor GOPAY berhasil disalin");
}

// Sistem Kontrol Audio Musik
let music = document.getElementById("music");
let musicBtn = document.querySelector(".music-btn");
let playing = false;

function toggleMusic(){
  if(!music) return; // Mencegah error jika file audio tidak ditemukan pada halaman
  
  if(!playing){
    music.play().then(() => {
      playing = true;
      musicBtn.classList.add("playing");
    }).catch(err => {
      console.log("Pemutaran otomatis diblokir browser, memerlukan interaksi pertama.");
    });
  } else {
    music.pause();
    playing = false;
    musicBtn.classList.remove("playing");
  }
}

// Sistem Toast Notifikasi dengan Transisi Halus
function showToast(text){
  let toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = text;
  document.body.appendChild(toast);

  // Trigger efek memudar masuk (Fade In)
  setTimeout(() => {
    toast.classList.add("show");
  }, 50);

  // Efek memudar keluar (Fade Out) setelah beberapa detik lalu hapus elemen
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 300); // Sinkronisasi durasi animasi CSS (0.3s)
  }, 2000);
}