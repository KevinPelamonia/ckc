function showForm() {
  document.getElementById("formPage").style.display = "block";
  document.getElementById("adminPage").style.display = "none";
}

function showAdmin() {
  document.getElementById("formPage").style.display = "none";
  document.getElementById("adminPage").style.display = "block";
  tampilData();
}

function daftar() {
  let nama = document.getElementById("nama").value;
  let sekolah = document.getElementById("sekolah").value;
  let jenjang = document.getElementById("jenjang").value;
  let mapel = document.getElementById("mapel").value;

  if (!nama || !sekolah) {
    alert("Isi data dulu bro!");
    return;
  }

  let data = JSON.parse(localStorage.getItem("peserta")) || [];

  data.push({nama, sekolah, jenjang, mapel});
  localStorage.setItem("peserta", JSON.stringify(data));

  alert("Berhasil daftar!");
}

function tampilData() {
  let data = JSON.parse(localStorage.getItem("peserta")) || [];
  let tabel = document.getElementById("data");
  tabel.innerHTML = "";

  let countMapel = {};

  data.forEach(p => {
    tabel.innerHTML += `
      <tr>
        <td>${p.nama}</td>
        <td>${p.sekolah}</td>
        <td>${p.jenjang}</td>
        <td>${p.mapel}</td>
      </tr>
    `;

    countMapel[p.mapel] = (countMapel[p.mapel] || 0) + 1;
  });

  // total peserta
  document.getElementById("total").innerText = data.length;

  // cari mapel favorit
  let favorit = "-";
  let max = 0;

  for (let m in countMapel) {
    if (countMapel[m] > max) {
      max = countMapel[m];
      favorit = m;
    }
  }

  document.getElementById("favorit").innerText = favorit;
}