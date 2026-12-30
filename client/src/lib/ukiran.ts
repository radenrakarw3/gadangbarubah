import ayamPop from "@assets/ukiran/ayam-pop.webp";
import dendengBalado from "@assets/ukiran/dendeng-balado.webp";
import gulaiKambing from "@assets/ukiran/gulai-kambing.webp";
import lapau from "@assets/ukiran/lapau.webp";
import manatiangPiriang from "@assets/ukiran/manatiang-piriang.webp";
import nasiBox from "@assets/ukiran/nasi-box.webp";
import nasiTumpeng from "@assets/ukiran/nasi-tumpeng.webp";
import randang from "@assets/ukiran/randang.webp";

/**
 * Gambar cukil kayu bergaya poster di dinding outlet Cikarang. Dipakai hanya selama belum ada
 * foto asli; begitu admin mengunggah foto, gambar ini tergantikan.
 */
const DISHES: [RegExp, string][] = [
  [/ayam pop/i, ayamPop],
  [/gulai kambing/i, gulaiKambing],
  [/dendeng balado/i, dendengBalado],
  [/tumpeng/i, nasiTumpeng],
  [/saji gadang|nasi box|mealbox/i, nasiBox],
  [/rendang|randang/i, randang],
];

export const dishPrint = (name: string) => DISHES.find(([word]) => word.test(name))?.[1];

const TOPICS: [RegExp, string][] = [
  [/reservasi|meja/i, manatiangPiriang],
  [/katering|paket|acara/i, nasiTumpeng],
  [/rendang|randang|kuliner|resep/i, randang],
];

export const articlePrint = (text: string) => TOPICS.find(([word]) => word.test(text))?.[1] ?? lapau;
