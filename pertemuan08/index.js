class Mahasiswa {
  constructor(nama, nim, jurusan, prodi) {
    this.nama = nama; //property
    this.nim = nim; //property
    this.jurusan = jurusan; //property
    this.prodi = prodi; //property
  }

  perkenalan() {
    return `Hallo nama saya ${this.nama},NIM ${this.nim},Jurusan ${this.jurusan},Prodi ${this.prodi}`;
  }
  perkenalan2() {
    return `hallo nama saya ${this.nama},NIM saya adalah ${this.nim},saya mengambil jurusan ${this.jurusan},dan prodi saya ${this.prodi}`;
  }
}

//membuat objek dari class mahasiswa
let mhs1 = new Mahasiswa("dimas", "T443356", "Teknik", "Teknik sipil");
let mhs2 = new Mahasiswa("dika", "T442433", "Teknik", "Teknik Informatika");
let mhs3 = new Mahasiswa("dani", "T441555", "Teknik", "Elektro");
let mhs4 = new Mahasiswa("rani", "T448766", "Kedokteran", "Keperawatan");

//akses property
// console.log(mhs3.nama, mhs3.nim, mhs3.jurusan, mhs3.prodi);
console.log(mhs4.nama, mhs1.nama, mhs2.nama, mhs3.nama);

// akses method
// console.log(mhs3.perkenalan());
console.log(mhs4.perkenalan2());
