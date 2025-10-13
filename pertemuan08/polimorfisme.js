class Burung {
  terbang() {
    return "birung bisa terbang";
  }
  suara() {
    return "Burung berkicau";
  }
}

class Elang extends Burung {
  terbang() {
    return "Elang terbang tinggi di langit";
  }
  suara() {
    return "Elang mengeluarkan suara khasnya";
  }
}
class Ayam extends Burung {
  terbang() {
    return "ayam terbang rendah";
  }
  suara() {
    return "ayam mengeluarkan suara petok-petok";
  }
}

let ayam = new Ayam();
let elang = new Elang();

console.log(ayam.terbang(), ayam.suara());
console.log(elang.terbang(), elang.suara());
