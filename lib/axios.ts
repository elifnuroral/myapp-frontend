import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
//axiosu proje genelinde ayarlamak için bu dosyayı oluşturdum.
//Tüm isteklerde otomatik olarak backend adresin (http://localhost:3001) kullanılır.
//import api from "@/lib/axios"; diyerek her sayfada tekrar ayarlamaya gerek kalmaz.
