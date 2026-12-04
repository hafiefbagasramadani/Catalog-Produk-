const modal = document.getElementById("modal-detail");
const detailGambar = document.getElementById("detail-gambar");
const detailNama = document.getElementById("detail-nama");
const detailDeskripsi = document.getElementById("detail-deskripsi");
const detailHarga = document.getElementById("detail-harga");
const detailJumlah = document.getElementById("detail-jumlah");
const tombolPesan = document.getElementById("tombol-pesan");
const NOMOR_WA = "6288994148254";

function updateLinkPesan() {
  const jumlah = Math.max(1, parseInt(detailJumlah.value, 10) || 1);
  const pesan =
    "Halo Pinsta, saya mau pesan:\n" +
    "Produk: " + detailNama.textContent + "\n" +
    "Jumlah: " + jumlah + " pcs";
  tombolPesan.href = "https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(pesan);
}

detailJumlah.addEventListener("input", updateLinkPesan);

function bukaDetail(kartu) {
  const gambar = kartu.querySelector("img");
  detailGambar.src = gambar.src;
  detailGambar.alt = gambar.alt;
  detailNama.textContent = kartu.querySelector("h4").textContent;
  detailDeskripsi.textContent = kartu.dataset.deskripsi || "Belum ada deskripsi.";
  const harga = kartu.querySelector(".isi-harga");
  detailHarga.innerHTML = harga ? harga.innerHTML : "";
  detailJumlah.value = 1;
  updateLinkPesan();
  modal.classList.add("tampil");
}

function tutupDetail() {
  modal.classList.remove("tampil");
}

document.querySelectorAll(".kartu .keranjang").forEach(tombol => {
  tombol.addEventListener("click", () => {
    bukaDetail(tombol.closest(".kartu"));
  });
});

document.getElementById("tutup-detail").addEventListener("click", tutupDetail);

modal.addEventListener("click", e => {
  if (e.target === modal) tutupDetail();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") tutupDetail();
});
