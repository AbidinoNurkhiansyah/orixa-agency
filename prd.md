# Product Requirements Document (PRD) - Orixa Agency

## 1. Role Pengguna (User Roles)

Sistem memiliki 4 hierarchy role utama:

1. **Admin Orixa**: Administrator utama yang mengelola sistem pusat.
2. **client**: pihak brand yang ingin mengajukan job ke admin orixa.
3. **Agency**: Pihak ketiga yang menaungi talent (influencer) dan PIC.
4. **Influencer (Talent)**: Pengguna yang berada di bawah naungan agency dan mengeksekusi job (kampanye/project).
5. **PIC (Person In Charge)**: Perwakilan operasional dari agency yang bertugas mengelola influencer dan job secara terfokus.

---

## 2. Fitur Utama (Features)

### A. Admin Orixa

- **Dashboard**: Melihat ringkasan data platform.
- **Manajemen Agency**:
  - Mengelola dan memantau list **Influencer**.
  - Mengelola list **PIC**.
- **Manajemen Job (Dari Brand ke Agency)**:
  - Membuat, mempublikasikan, dan mengelola Job **Non-Visit**.
  - Membuat, mempublikasikan, dan mengelola Job **Visit**.
  - _(Catatan: Kesepakatan job dengan Brand/Client dilakukan di luar sistem. Admin hanya melakukan input/share job tersebut ke dalam sistem Orixa agar bisa diambil oleh Agency)._
- **Tracking Sistem Pembayaran (Payment)**:
  - Proses pencairan/pembayaran dilakukan secara **manual** di luar sistem, namun semua **dicatat (tracked) ke dalam sistem**.
  - **Skema Fee Potongan Job dari Admin**:
    - Job yang diinput oleh Admin Orixa (dari Brand) akan memotong budget sebesar **20%** sebelum diberikan ke Talent.
    - Pembagiannya: **10% untuk Admin Orixa** dan **10% untuk Agency**. Talent menerima sisa **80%**.

### B. Agency

- **Dashboard**: Ringkasan performa agency.
- **Manajemen Influencer**: Mengelola data talent yang tergabung dengan agency.
- **Manajemen PIC**: Mengelola sub-admin (PIC) untuk agency tersebut.
- **Manajemen Job**:
  - Membuat job sendiri secara mandiri untuk ditawarkan langsung kepada talent.
  - Menerima dan mengatur alokasi job dari **Admin Orixa** (Tipe: Non-Visit & Visit).
- **Tracking Sistem Pembayaran (Payment)**:
  - **Skema Fee Potongan Job Mandiri Agency**:
    - Job yang diinput secara mandiri oleh Agency akan memotong budget sebesar **10%** dari total budget.
    - Pembagiannya: **10% mutlak untuk Agency**. Talent menerima sisa **90%**.

### C. Influencer (Talent)

- **Dashboard**: Ringkasan akun (job aktif, tracking pendapatan, file/history, dll).
- **Akses PIC**: Melihat dan berkoordinasi dengan PIC terkait.
- **Akses Job**:
  - Menerima tawaran dan mengerjakan job yang ditugaskan oleh **Agency** (Tipe: Non-Visit & Visit).

### D. PIC

- **Kelola Influencer**: Membantu agency untuk mengatur dan membimbing beberapa influencer.
- **Kelola Job**: Memfilter, assign, dan tracking progress job untuk masing-masing influencer di bawah kendalinya.

### E. Client

- **Dashboard**: Ringkasan performa client.
- **Manajemen Job**: Membuat job sendiri dan mengajukan ke admin orixa, lalu bisa memonitoring progress job tersebut.
- **Tracking Sistem Pembayaran (Payment)**:
  - **Skema Fee Potongan Job dari Admin**:
    - Job yang diinput oleh Admin Orixa (dari Brand) akan memotong budget sebesar **20%** sebelum diberikan ke Talent.
    - Pembagiannya: **10% untuk Admin Orixa** dan **10% untuk Agency**. Talent menerima sisa **80%**.

---

## 3. Detail Pembuatan Job (Admin Orixa & Agency)

Sistem pembuatan job di sisi Admin Orixa maupun Agency tidak ada perubahan data atau struktur form. Proses pengajuannya akan tetap mengadaptasi dan menggunakan _flow_ beserta form yang sama persis dengan yang saat ini diimplementasikan pada direktori sistem:

- `features/jobs`
- `app/client/job-saya`

ketentuan fitur time line

1. jika jobnya dari client/brand lalu pastinya bakal di kirim ke admin, admin bakal share ke agency. maka access time line untuk tandai selesai ada di admin.
2. jika jobnya datang dari agency langsung maka agency yg tandai selesai. admin tidak ada access apa-apa.
3. jika job dari client/brand dan disalurkan oleh admin ke agency. maka pic agency hanya bisa lihat progress nya saja tidak ada access lain
