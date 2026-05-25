import { tracking, upbjjList, kategoriList, pengirimanList, paket, stock } from "./dataBahanAjar.js";

const { createApp } = Vue;

createApp({
    data() {
        return {
            paket: paket,

            deliveryOrders: [],

            selectedPaketKode: "",

            form: {
                nim: "",
                nama: "",
                ekspedisi: "",
                tanggal: new Date().toISOString().split("T")[0],
            },

            errorMessage: "",
        };
    },

    computed: {
        nomorDO() {
            const tahun = new Date().getFullYear();
            const nomor = String(this.deliveryOrders.length + 1).padStart(3, "0");

            return `DO${tahun}-${nomor}`;
        },

        selectedPaket() {
            return this.paket.find((item) => {
                return item.kode === this.selectedPaketKode;
            });
        },
    },

    methods: {
        tambahDO() {
            if (!this.form.nim || !this.form.nama || !this.form.ekspedisi || !this.selectedPaket) {
                this.errorMessage = "Data belum lengkap";
                return;
            }

            this.deliveryOrders.push({
                nomorDO: this.nomorDO,
                nim: this.form.nim,
                nama: this.form.nama,
                ekspedisi: this.form.ekspedisi,
                namaPaket: this.selectedPaket.nama,
                tanggal: this.form.tanggal,
                totalHarga: this.selectedPaket.harga,
            });

            this.errorMessage = "";

            this.form = {
                nim: "",
                nama: "",
                ekspedisi: "",
                tanggal: new Date().toISOString().split("T")[0],
            };

            this.selectedPaketKode = "";
        },
    },

    watch: {
        selectedPaketKode(newValue) {
            console.log("Paket dipilih:", newValue);
        },

        deliveryOrders: {
            deep: true,
            handler(value) {
                console.log("Jumlah DO:", value.length);
            },
        },
    },
}).mount("#app");
