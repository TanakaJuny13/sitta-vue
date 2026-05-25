import { tracking, upbjjList, kategoriList, pengirimanList, paket, stock } from "./dataBahanAjar.js";

const { createApp } = Vue;

createApp({
    data() {
        return {
            bahanAjar: stock.map((item) => ({
                ...item,
                isEditing: false,
            })),
            upbjjList: upbjjList,

            selectedUpbjj: "",
            selectedKategori: "",
            sortBy: "judul",

            showWarning: false,
            showEmpty: false,

            form: {
                kode: "",
                judul: "",
                kategori: "",
                upbjj: "",
                lokasiRak: "",
                qty: 0,
                safety: 0,
                harga: 0,
                catatanHTML: "",
            },

            errorMessage: "",
            editIndex: null,
        };
    },

    computed: {
        kategoriFiltered() {
            const kategori = this.bahanAjar
                .filter((item) => {
                    return item.upbjj === this.selectedUpbjj;
                })
                .map((item) => item.kategori);

            return [...new Set(kategori)];
        },

        filteredData() {
            let result = [...this.bahanAjar];

            if (this.selectedUpbjj) {
                result = result.filter((item) => {
                    return item.upbjj === this.selectedUpbjj;
                });
            }

            if (this.selectedKategori) {
                result = result.filter((item) => {
                    return item.kategori === this.selectedKategori;
                });
            }

            if (this.showWarning) {
                result = result.filter((item) => {
                    return item.qty < item.safety;
                });
            }

            if (this.showEmpty) {
                result = result.filter((item) => {
                    return item.qty === 0;
                });
            }

            result.sort((a, b) => {
                if (this.sortBy === "judul") {
                    return a.judul.localeCompare(b.judul);
                }

                if (this.sortBy === "qty") {
                    return a.qty - b.qty;
                }

                if (this.sortBy === "harga") {
                    return a.harga - b.harga;
                }
            });

            return result;
        },
    },

    methods: {
        resetFilter() {
            this.selectedUpbjj = "";
            this.selectedKategori = "";
            this.sortBy = "judul";
            this.showWarning = false;
            this.showEmpty = false;
        },

        toggleEdit(item) {
            item.isEditing = !item.isEditing;
        },

        editData(item) {
            this.form = {
                kode: item.kode,
                judul: item.judul,
                kategori: item.kategori,
                upbjj: item.upbjj,
                lokasiRak: item.lokasiRak,
                qty: item.qty,
                safety: item.safety,
                harga: item.harga,
                catatanHTML: item.catatanHTML,
            };

            this.editIndex = this.bahanAjar.indexOf(item);
        },

        simpanData() {
            if (!this.form.kode || !this.form.judul || !this.form.kategori || !this.form.upbjj) {
                this.errorMessage = "Semua field wajib diisi";
                return;
            }

            if (this.editIndex !== null) {
                this.bahanAjar[this.editIndex] = {
                    ...this.form,
                };
            } else {
                this.bahanAjar.push({
                    ...this.form,
                });
            }

            this.errorMessage = "";

            this.form = {
                kode: "",
                judul: "",
                kategori: "",
                upbjj: "",
                lokasiRak: "",
                qty: 0,
                safety: 0,
                harga: 0,
                catatanHTML: "",
            };
        },
    },

    watch: {
        selectedUpbjj(newValue) {
            this.selectedKategori = "";
        },

        showWarning(newValue) {},
    },
}).mount("#app");
