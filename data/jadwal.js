// data/jadwal.js
// Data statis jadwal kuliah dikelompokkan berdasarkan hari
// Format sesuai kebutuhan SectionList: { title, data: [...] }

const jadwalData = [
  {
    title: 'Senin',
    data: [
      {
        id: 'S001',
        matkul: 'Pemrograman Mobile',
        ruang: 'Ruang A201',
        jam: '08.00 - 10.30',
      },
      {
        id: 'S002',
        matkul: 'Kecerdasan Buatan',
        ruang: 'Ruang B102',
        jam: '13.00 - 15.30',
      },
    ],
  },
  {
    title: 'Selasa',
    data: [
      {
        id: 'S003',
        matkul: 'Basis Data Lanjut',
        ruang: 'Ruang C301',
        jam: '09.00 - 11.30',
      },
      {
        id: 'S004',
        matkul: 'Jaringan Komputer',
        ruang: 'Lab Jaringan',
        jam: '13.00 - 14.40',
      },
    ],
  },
  {
    title: 'Rabu',
    data: [
      {
        id: 'S005',
        matkul: 'Rekayasa Perangkat Lunak',
        ruang: 'Ruang A301',
        jam: '10.00 - 12.30',
      },
    ],
  },
];

export default jadwalData;
