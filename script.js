function hitungUmur() {
    let tahunLahir = document.getElementById("tahun").value;
    let hasil = document.getElementById("hasil");
    let tahunSekarang = new Date().getFullYear();

    // Cek jika kosong
    if (tahunLahir === "" || tahunLahir === null) {
        hasil.innerHTML = "Tahun tidak boleh kosong!";
        hasil.style.color = "red";
        return;
    }

    // Ubah ke angka
    tahunLahir = Number(tahunLahir);

    // Cek jika lebih dari tahun sekarang
    if (tahunLahir > tahunSekarang) {
        hasil.innerHTML = "Tahun tidak boleh lebih dari tahun sekarang!";
        hasil.style.color = "red";
        return;
    }

    // Cek jika tahun lahir sama dengan tahun sekarang
    if (tahunLahir === tahunSekarang) {
        hasil.innerHTML = "Tahun tidak boleh sama dengan tahun sekarang!";
        hasil.style.color = "red";
        return;
    }

    // Hitung umur
    let umur = tahunSekarang - tahunLahir;
    hasil.innerHTML = "Umur kamu sekarang adalah " + umur + " tahun.";
    hasil.style.color = "black";
}
