const tombol = document.getElementById("tombol");

tombol.addEventListener("mouseenter", function() {

    // Mengambil ukuran layar
    const lebar = window.innerWidth;
    const tinggi = window.innerHeight;

    // Menghitung posisi secara acak
    const posisiX = Math.random() * (lebar - tombol.offsetWidth);
    const posisiY = Math.random() * (tinggi - tombol.offsetHeight);

    // Memindahkan tombol
    tombol.style.left = posisiX + "px";
    tombol.style.top = posisiY + "px";
    tombol.style.transform = "none";

});

// Event ketika tombol berhasil diklik
tombol.addEventListener("click", function() {
    alert("Selamat! Kamu berhasil mengklik tombol!");
});