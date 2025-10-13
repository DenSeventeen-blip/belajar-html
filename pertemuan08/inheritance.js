// parent class
class hewan {
  constructor(nama) {
    this.nama = nama;
  }
  makan() {
    return `${this.nama} sedang makan`;
  }
  minum() {
    return `${this.nama} sedang minum`;
  }
  tidur() {
    return `${this.nama}sedang tidur`;
  }
}
// pewarisan di tandai dengan keyword extends
// chill class
class Kucing extends hewan {
  menjilat() {
    return `${this.nama} Menjilat`;
  }
}

let kucing = new Kucing("dedi");
console.log(kucing.minum());
console.log(kucing.menjilat());

class Ular extends hewan {
  melilit() {
    return `${this.nama} Melilit mangsa`;
  }
}
let ular = new Ular("jarwo");
console.log(ular.makan());
console.log(ular.melilit());
