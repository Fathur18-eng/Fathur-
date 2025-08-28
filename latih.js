
      let angka1 = parseFloat(prompt("masukkan angka pertama:"));
      let angka2 = parseFloat(prompt("masukkan angka kedua:"));

      let operator = prompt("masukkan operator (+, -, *, /):");
      
      let hasil ;

      if (operator === "+") {
        hasil = angka1 + angka2;
      } else if (operator === "-") {
        hasil = angka1 - angka2;
      } else if (operator === "*") {
        hasil = angka1 * angka2;
      } else if (operator === "/") {
        hasil = angka1 / angka2;
      } else {
        hasil = "operator tidak ditemukan";
  }
      alert("hasil: " + hasil);
      console.log("hasil: " + hasil);
    

