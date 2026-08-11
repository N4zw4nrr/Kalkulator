function appendValue(value) {
  const display = document.getElementById("display");
  // Mencegah pesan "Error" menumpuk jika pengguna langsung menekan angka setelah error
  if (display.value === "Error") {
    display.value = "";
  }
  display.value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculate() {
  const display = document.getElementById("display");
  if (!display.value) return; // Jangan jalankan eval jika input kosong

  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}
