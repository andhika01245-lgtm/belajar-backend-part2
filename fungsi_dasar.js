// File: fungsi_dasar.js
// 1. MEMBUAT FUNGSI (Menulis Resep)
function sapaSiswa(nama) {
    return "Halo, " + nama + "! Selamat belajar Backend.";
}
function hitungLuasPersegi(sisi) {
    let luas = sisi * sisi;
    return luas;
}
// 2. MEMANGGIL FUNGSI (Memasak)
let pesan1 = sapaSiswa("Budi");
let pesan2 = sapaSiswa("Siti");
console.log(pesan1);
console.log(pesan2);
// Menghitung langsung di dalam console
console.log("Luas tanah: " + hitungLuasPersegi(10) + " meter");
console.log("Luas meja: " + hitungLuasPersegi(5) + " meter");