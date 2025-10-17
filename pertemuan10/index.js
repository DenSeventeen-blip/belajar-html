// variabel
const form = document.getElementById("form");
const namaInput = document.getElementById("nama");
const alamatInput = document.getElementById("alamat");
const nomorInput = document.getElementById("nomor");
const tableData = document.getElementById("tableData");

// data list
let dataList = JSON.parse(localStorage.getItem("dataList")) || [];

// tampilkan data
function tampilkanData() {
  tableData.innerHTML = "";
  dataList.forEach((data, index) => {
    const row = `
        <tr> 
        <td> ${index + 1} </td>
        <td> ${data.nama} </td>
        <td> ${data.alamat} </td>
        <td> ${data.nomor} </td>
        <td>
        <button class="edit" onclick="editData(${index})">Edit</button>
        <button class="hapus" onclick ="hapusData(${index})">Hapus</button>
        </td>

        </tr>`;
    tableData.innerHTML += row;
  });
}

// tambah data
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const nama = namaInput.value.trim();
  const alamat = alamatInput.value.trim();
  const nomor = nomorInput.value.trim();

  // koreksi
  if (nama !== "" && alamat !== "" && nomor !== "") {
    dataList.push({ nama, alamat, nomor });
    namaInput.value = "";
    alamatInput.value = "";
    nomorInput.value = "";
    simpanData();
    tampilkanData();
  }
});

// simpan data
function simpanData() {
  localStorage.setItem("dataList", JSON.stringify(dataList));
}

// edit data
function editData(index) {
  const namaBaru = prompt("Edit Nama:", dataList[index].nama);
  const alamatBaru = prompt("Edit Alamat:", dataList[index].alamat);
  const nomorBaru = prompt("Edit Nomor:", dataList[index].nomor);

  if (namaBaru !== null && namaBaru.trim() !== "" && alamatBaru !== null && alamatBaru.trim() !== "" && nomorBaru !== null && nomorBaru.trim() !== "") {
    dataList[index] = { nama: namaBaru.trim(), alamat: alamatBaru.trim(), nomor: nomorBaru.trim() };
    simpanData();
    tampilkanData();
  }
}

function hapusData(index) {
  if (confirm("Yakin ingin menghapus data ini")) {
    dataList.splice(index, 1);
    simpanData();
    tampilkanData();
  }
}
tampilkanData();
//
