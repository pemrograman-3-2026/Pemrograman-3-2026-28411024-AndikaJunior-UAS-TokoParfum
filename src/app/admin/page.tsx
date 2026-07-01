'use client'

export default function Dashboard() {
  return (
    <div className="container-fluid px-4 py-5">
      <div 
        className="card border-0 shadow-sm p-5 text-center text-md-start text-white mb-4" 
        style={{ 
          borderRadius: "16px",
          background: "linear-gradient(135deg, #1e2a3a 0%, #2c3e50 100%)" 
        }}
      >
        <div className="row align-items-center">
          <div className="col-md-9">
            <h2 className="fw-bold mb-2" style={{ letterSpacing: "-0.5px" }}>
              Selamat Datang Admin !
            </h2>
            <p className="text-white-50 fs-5 mb-0">
              Manajemen Toko Parfum,Silahkan Pilih menu di sebelah kiri untuk mengelola data produk, kategori, dan memantau transaksi masuk.
            </p>
          </div>
          <div className="col-md-3 text-center d-none d-md-block">
            <div className="display-3 text-white-50 opacity-25">⚙️</div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 bg-white h-100" style={{ borderRadius: "12px" }}>
            <div className="fs-3 mb-2">📦</div>
            <h6 className="fw-bold text-dark">Kelola Produk</h6>
            <p className="text-muted small mb-0">Tambah parfum baru, update stok secara berkala, atau sesuaikan harga jual katalog toko.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 bg-white h-100" style={{ borderRadius: "12px" }}>
            <div className="fs-3 mb-2">🏷️</div>
            <h6 className="fw-bold text-dark">Atur Kategori</h6>
            <p className="text-muted small mb-0">Kelompokkan varian aroma parfum (Fresh, Sweet, Smokey) agar memudahkan pelanggan mencari produk.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 bg-white h-100" style={{ borderRadius: "12px" }}>
            <div className="fs-3 mb-2">📊</div>
            <h6 className="fw-bold text-dark">Pantau Transaksi</h6>
            <p className="text-muted small mb-0">Lihat dan konfirmasi riwayat pembelian parfum dari pelanggan yang masuk ke dalam sistem.</p>
          </div>
        </div>
      </div>
    </div>
  )
}