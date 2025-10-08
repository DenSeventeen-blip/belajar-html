let nama = "dika";
let ttl = "gresik-03-2005";
let umur = 20;

console.log(`Nama ${nama} TTL ${ttl} Umur${umur}`);
// contoh array tanpa objek
let menu = ["sate ayam", "sate kambing", "sate kelinci"];
// console.log(menu);
// window.alert(menu[0]);

// contoh array dengan objek
let karyawan = { nama: "dimas", umur: 20, pekerjaan: "penjual sate", alamat: "surabaya" };
// console.log(karyawan);
// window.alert(karyawan);

console.error("ini sedang error");
console.warn("peringatan");
// contoh alert
// alert("ini alert");
// alert("nama: " + nama + "TTL " + ttl + "Umur " + umur);
// alert(`nama: ${nama} TTL ${ttl} umur saya ${umur} tahun`);

document.getElementById("mynama").textContent = "dimas arfian";
document.getElementById("myalamat").textContent = "Lamongan";
document.getElementById("mypekerjaan").textContent = "pelajar";

document.getElementsByClassName("kotak")[0].style.backgroundColor = "lightblue";
document.getElementsByClassName("kotak")[1].style.backgroundColor = "lightblue";

document.getElementsByClassName("kotak1")[0].textContent = "kotak1";
document.getElementsByClassName("kotak2")[0].textContent = "kotak2";

// contoh aritmatika
let a = 20;
let b = 10;
let c = 5;
let penjumlahan = a + b + c;
window.alert(`hasil penjumlahan a + b + c = ${penjumlahan} `);

let alas = 20;
let tinggi = 10;
let luassegitiga = 0.5 * alas * tinggi;
window.alert(`hasil luas segitiga adalah = ${luassegitiga}`);
let x = 10;
x++;
console.log(`nilai x setelah di increment = ${x}`);
x--;
console.log(`nilai x setelah di decrement = ${x}`);
