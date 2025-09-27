function formatNama(str) {
  return str
    .toLowerCase()
    .split(' ')
    .map(kata => kata.charAt(0).toUpperCase() + kata.slice(1))
    .join(' ');
}



const pengguna = JSON.parse(localStorage.getItem('currentUser'));
// document.getElementById("nama").textContent = formatNama(JSON.stringify(pengguna.name).replaceAll('"',''));
// document.getElementById("wa").textContent = formatNama(JSON.stringify(pengguna.phone).replaceAll('"',''));
// ambil semua data di localStorage
const dataPenghasilan = JSON.parse(localStorage.getItem('dataPenghasilan'));
const bruto = parseInt(JSON.parse(dataPenghasilan.bruto));
const netto = parseInt(JSON.parse(dataPenghasilan.netto));
const biayaJabatan = parseInt(JSON.parse(dataPenghasilan.biayaJabatan));
const gajiSetahun = parseInt(JSON.parse(dataPenghasilan.gajiSetahun));
const iuranPensiun = parseInt(JSON.parse(dataPenghasilan.iuranPensiun));
const jkkm = parseInt(JSON.parse(dataPenghasilan.jkkm));
const tanggungan = parseInt(JSON.parse(dataPenghasilan.jumlahTanggungan));
const jumlahZakat = parseInt(JSON.parse(dataPenghasilan.jumlahZakat));
const pkp = parseInt(JSON.parse(dataPenghasilan.pkp));
const PKP = parseInt(JSON.parse(dataPenghasilan.pkp));
const ptkp = parseInt(JSON.parse(dataPenghasilan.ptkp));
const statusKawin = JSON.stringify(dataPenghasilan.statusKawin);
const tarif = parseInt(JSON.parse(dataPenghasilan.tarif));
const thr = parseInt(JSON.parse(dataPenghasilan.thr));
const totalBonus = parseInt(JSON.parse(dataPenghasilan.totalBonus));
const totalPengurang = parseInt(JSON.parse(dataPenghasilan.totalPengurang));
const totalTarif = parseInt(JSON.parse(dataPenghasilan.totalTarif));
const level = parseInt(JSON.parse(dataPenghasilan.level));

function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(angka).replace("Rp", "Rp ");
}

document.getElementById('gajiSetahun').textContent = formatRupiah(gajiSetahun);
document.getElementById('jkkm').textContent = formatRupiah(jkkm);
document.getElementById('thr').textContent = formatRupiah(thr);
document.getElementById('totalBonus').textContent = formatRupiah(totalBonus)+" +";
document.getElementById('bruto').textContent = formatRupiah(bruto);
document.getElementById('biayaJabatan').textContent = formatRupiah(biayaJabatan) + " +";
document.getElementById('iuranPensiun').textContent = formatRupiah(iuranPensiun);
document.getElementById('jumlahZakat').textContent = formatRupiah(jumlahZakat);
document.getElementById('totalPengurang').textContent = formatRupiah(totalPengurang) + " -";
document.getElementById('netto').textContent = formatRupiah(netto);
document.getElementById('tanggungan').textContent = formatRupiah(tanggungan*4500000) + " +";
document.getElementById('ptkp').textContent = formatRupiah(ptkp) + " -";
document.getElementById('pkp').textContent = formatRupiah(pkp);
if (level==1){
  document.getElementById('label1').textContent = "5% X "+ formatRupiah(pkp);
  document.getElementById('level1').textContent = formatRupiah(totalTarif);
  document.getElementById('totalTarif').textContent = formatRupiah(totalTarif);
} else if (level==2){
  document.getElementById('label1').textContent = "5% X Rp 60.000.000";
  document.getElementById('level1').textContent = "Rp 3.000.000";
  document.getElementById('label2').textContent = "15% X "+ formatRupiah(pkp-60000000);
  document.getElementById('level2').textContent = formatRupiah(tarif);
  document.getElementById('totalTarif').textContent = formatRupiah(totalTarif);

}  else if (level==3){
  document.getElementById('label1').textContent = "5% X Rp 60.000.000";
  document.getElementById('level1').textContent = "Rp 3.000.000";
  document.getElementById('label2').textContent = "15% X Rp 190.000.000";
  document.getElementById('level2').textContent = "Rp 28.500.000";
  document.getElementById('label3').textContent = "25% X "+ formatRupiah(pkp-250000000);
  document.getElementById('level3').textContent =  formatRupiah(tarif);
} else if (level==4){
  document.getElementById('label1').textContent = "5% X Rp 60.000.000";
  document.getElementById('level1').textContent = "Rp 3.000.000";
  document.getElementById('label2').textContent = "15% X Rp 190.000.000";
  document.getElementById('level2').textContent = "Rp 28.500.000";
  document.getElementById('label3').textContent = "25% X Rp 250.000.000";
  document.getElementById('level3').textContent =  "Rp 75.000.000";
  document.getElementById('label4').textContent = "30% X "+ formatRupiah(pkp-500000000);
  document.getElementById('level4').textContent =  formatRupiah(tarif);
}
console.log(totalTarif)


