const menuMakanan = { // Membuat object bernama menuMakanan
    data: [], // Array kosong untuk menyimpan daftar makanan
    nextId: 1, // ID awal yang akan digunakan (tapi belum dipakai di kode ini)

    tambahBanyak: function(...makanan) { // Method untuk menambahkan banyak makanan sekaligus
        makanan.forEach((m) => { // Looping setiap makanan yang dimasukkan
            const { ID, nama, harga } = m; // Destructuring: ambil ID, nama, harga dari object makanan
            this.data.push({ ID, nama, harga, tersedia: true }); // Masukkan ke array data dengan properti tersedia: true
            console.log(`Makanan ${nama} berhasil ditambahkan`); // Tampilkan pesan bahwa makanan berhasil ditambahkan
        });
    },
    
    lihat: function() { // Method untuk menampilkan daftar menu
        console.log("MENU MAKANAN"); // Judul menu
        if (this.data.length === 0) { // Jika data masih kosong
            console.log("Tidak ada makanan"); // Cetak pesan tidak ada makanan
        } else { // Jika ada data makanan
            this.data.forEach((item) => { // Looping setiap item makanan
                const { ID, nama, harga, tersedia } = item; // Ambil nilai dari setiap property makanan
                console.log(`ID: ${ID}, Nama: ${nama}, Harga: ${harga}, Tersedia: ${tersedia ? "Ya" : "Tidak"}`); 
                // Tampilkan informasi makanan, tersedia ditulis "Ya" atau "Tidak"
            });
        }
    },
    
    editHarga: function(updateData) { // Method untuk mengedit harga makanan
        const { ID, harga } = updateData; // Ambil ID dan harga dari data yang diinput
        const index = this.data.findIndex((item) => item.ID === ID); // Cari index makanan berdasarkan ID
        if (index !== -1) { // Jika makanan ditemukan
            this.data[index].harga = harga; // Update harga makanan
            console.log(`Harga makanan dengan ID ${ID} berhasil diubah`); // Tampilkan pesan berhasil
        } else { // Jika makanan tidak ditemukan
            console.log(`Makanan dengan ID ${ID} tidak ditemukan`); // Tampilkan pesan error
        }
    },
    
    hapusBanyak: function(...ids) { // Method untuk menghapus banyak makanan berdasarkan ID
        ids.forEach((ID) => { // Looping setiap ID yang diberikan
            const index = this.data.findIndex((item) => item.ID === ID); // Cari index makanan
            if (index !== -1) { // Jika ditemukan
                const { nama } = this.data[index]; // Ambil nama makanan yang akan dihapus
                this.data.splice(index, 1); // Hapus makanan dari array data
                console.log(`Makanan ${nama} berhasil dihapus`); // Tampilkan pesan berhasil
            } else { // Jika tidak ditemukan
                console.log(`Makanan dengan ID ${ID} tidak ditemukan`); // Log akan menampilkan makanan tidak ditemukan
            }
        });
    },
    
    salinMenu: function(...pilihId) { // Method untuk menyalin daftar menu
        if (pilihId.length === 0) { // Jika tidak ada ID yang dipilih
            return [...this.data]; // Kembalikan semua data menu
        } else { // Jika ada ID yang dipilih
            return this.data.filter((item) => pilihId.includes(item.ID)); // Kembalikan hanya menu dengan ID yang sesuai
        }
    }
};

console.log("TESTING MENU MAKANAN") // Cetak pesan awal untuk testing

menuMakanan.tambahBanyak( // Panggil method tambahBanyak untuk menambahkan menu
    { ID : 1, nama: "Nasi Goreng", harga: 25000 }, // Data makanan pertama
    { ID : 2, nama: "Mie Ayam", harga: 20000 }, // Data makanan kedua
    { ID : 3, nama: "Es Teh", harga: 5000  }, // Data makanan ketiga
    { ID : 4, nama: "Ayam Bakar", harga: 35000 }, // Data makanan keempat
);

menuMakanan.lihat(); // Tampilkan daftar makanan

menuMakanan.editHarga({ ID: 1, harga: 28000 }); // Ubah harga makanan dengan ID = 1
menuMakanan.editHarga({ID: 2, harga: 6000}); // Ubah harga makanan dengan ID = 2

menuMakanan.hapusBanyak(2, 4); // Hapus makanan dengan ID 2 dan 4

menuMakanan.lihat(); // Tampilkan daftar menu setelah dihapus

const menuBackup = menuMakanan.salinMenu(); // Salin semua menu yang ada ke variabel baru
const menuPilihan = menuMakanan.salinMenu(1, 3); // Salin hanya menu dengan ID 1 dan 3

console.log("Backup semua menu:", menuBackup); // Tampilkan backup semua menu
console.log("Menu pilihan:", menuPilihan); // Tampilkan menu pilihan


