class BankAccount {
  #saldo = 0;

  setor(jumlah) {
    this.#saldo += jumlah;
  }

  tarik(jumlah) {
    if (jumlah <= this.#saldo) {
      this.#saldo -= jumlah;
    } else {
      console.log("saldo anda tidak mencukupi");
    }
  }
  cekSaldo() {
    return `saldo anda Rp ${this.#saldo}`;
  }
}

let akun = new BankAccount();
akun.setor(200000);
akun.tarik(50000);

console.log(akun.cekSaldo());
