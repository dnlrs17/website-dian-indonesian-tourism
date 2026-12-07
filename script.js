
const hargaWisata = {
    "Bali": 2500000,
    "Raja Ampat": 4000000,
    "Borobudur": 1500000
};

const hargaHotel = {
    "The Bali Resort": 1200000,
    "Jogja Heritage Hotel": 750000,
    "Lombok Beach Hotel": 900000
};

// Tombol pilih hotel
document.querySelectorAll(".pilih").forEach(button => {
    button.addEventListener("click", function() {
        document.getElementById("pilihanHotel").value =
            this.dataset.hotel;

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Proses pemesanan
document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const destinasi = document.getElementById("destinasi").value;
    const hotel = document.getElementById("pilihanHotel").value;
    const tanggal = document.getElementById("tanggal").value;
    const jumlah = Number(document.getElementById("jumlah").value);
    const malam = Number(document.getElementById("malam").value);

    if (jumlah < 1 || malam < 1) {
        alert("Jumlah orang dan malam harus minimal 1.");
        return;
    }

    const biayaWisata = hargaWisata[destinasi] * jumlah;
    const biayaHotel = hargaHotel[hotel] * malam;
    const total = biayaWisata + biayaHotel;

    const formatRupiah = angka =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }).format(angka);

    const hasil = document.getElementById("hasil");

    hasil.hidden = false;

    hasil.innerHTML = `
        <h3>Pemesanan Berhasil Diproses!</h3>
        <p><b>Nama:</b> ${nama}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Destinasi:</b> ${destinasi}</p>
        <p><b>Hotel:</b> ${hotel}</p>
        <p><b>Tanggal:</b> ${tanggal}</p>
        <p><b>Jumlah Wisatawan:</b> ${jumlah} orang</p>
        <p><b>Lama Menginap:</b> ${malam} malam</p>
        <hr>
        <p>Biaya Wisata: ${formatRupiah(biayaWisata)}</p>
        <p>Biaya Hotel: ${formatRupiah(biayaHotel)}</p>
        <h3>Total Pembayaran: ${formatRupiah(total)}</h3>
        <p>Terima kasih telah memilih Indonesian Tourism!</p>
    `;

    hasil.scrollIntoView({ behavior: "smooth" });
});
