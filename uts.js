let lahan = [
  ["subur", "kering", "subur", "tandus"],
  ["kering", "kering", "subur", "kering"],
  ["subur", "subur", "subur", "kering"]
];

const weatherData = {
  temperature: 26,
  humidity: 60,  
  windSpeed: 10   
};

function isCuacaIdeal(cuaca) {
  return (
    cuaca.temperature >= 20 && cuaca.temperature <= 30 &&
    cuaca.humidity > 50 &&
    cuaca.windSpeed < 20
  );
}

function periksaBaris(lahan) {
  for (let i = 0; i < lahan.length; i++) {
    const baris = lahan[i];
    const jumlahSubur = baris.filter(petak => petak === "subur").length;

        if (jumlahSubur / baris.length < 0.5) {
      lahan[i] = baris.map(() => "kering"); 
    }
  }
  return lahan;
}

function tanamBerdasarkanCuaca(lahan, cuaca) {
  const cuacaBaik = isCuacaIdeal(cuaca);
  for (let i = 0; i < lahan.length; i++) {
    for (let j = 0; j < lahan[i].length; j++) {
      if (lahan[i][j] === "subur") {
        lahan[i][j] = cuacaBaik ? "ditanami" : "dibiarkan";
      }
    }
  }
  return lahan;
}

console.log("=== Kondisi Awal Lahan ===");
console.table(lahan);

lahan = periksaBaris(lahan);
console.log("\n=== Setelah Pemeriksaan Baris ===");
console.table(lahan);

lahan = tanamBerdasarkanCuaca(lahan, weatherData);
console.log("\n=== Setelah Pengecekan Cuaca ===");
console.table(lahan);