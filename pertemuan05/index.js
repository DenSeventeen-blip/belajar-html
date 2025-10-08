function klikTombol() {
  document.getElementById("pesanklik").innerText = "tombol sudah diklik";
}

// function ubah warna
function ubahWarnah() {
  let warna = document.getElementById("pilihanWarna").value;
  document.getElementById("kotakWarna").style.background = warna;
}

function hoverMasuk() {
  document.getElementById("hoverbox").classList.add("highlight");
  document.getElementById("hoverbok").innerText = "mouse masuk kedalam Box";
}
function hoverKeluar() {
  document.getElementById("hoverbox").classList.remove("highlight");
  document.getElementById("hoverbox").innerText = "mouse keluar dari Box";
}
