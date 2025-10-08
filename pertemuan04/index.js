function getName() {
  let name = document.getElementById("name").value;
  let alamat = document.getElementById("alamat").value;
  let usia = document.getElementById("usia").value;
  console.log("nama anda adalah " + name + " alamat anda di " + alamat + " dan usia anda " + usia);
}
function cekUmur() {
  const umur = document.getElementById("umur").value;
  let hasil = "";

  if (umur > 18) {
    hasil = "kamu sudah dewasa";
  } else if (umur > 12) {
    hasil = "kamu sudah Remaja";
  } else if (umur > 0) {
    hasil = "kamu anak anak";
  } else {
    hasil = "masukkan umur yang valid";
  }

  document.getElementById("hasilUmur").innerText = hasil;
}

function cekDiskon() {
  let isMember = document.getElementById("isMember").checked;
  let totalBelanja = parseInt(document.getElementById("totalBelanja").value);
  let kantong = document.getElementById("kantong").checked;
  let hasil = "";

  if (isMember || totalBelanja >= 100000 || !kantong) {
    hasil = `Selamat, Anda mendapatkan diskon 10% 🎉 dan total belanja anda jadi ${totalBelanja + 2000}`;
  } else if (!isMember && totalBelanja >= 80000) {
    hasil = "Anda mendapatkan potongan ongkir 5% 🚚";
  } else {
    hasil = "Maaf, Anda tidak mendapatkan diskon.";
  }

  document.getElementById("hasilDiskon").innerText = hasil;
}
