'use client'

export default function Dashboard() {
  return (
    <div className="container-fluid px-4 py-5">
      <div 
        className="card border-0 shadow-sm p-5 text-center text-md-start bg-white" 
        style={{ 
          borderRadius: "16px",
          background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)" 
        }}
      >
        <div className="row align-items-center">
          <div className="col-md-8">
            <span className="badge bg-soft-primary text-primary px-3 py-2 rounded-pill mb-3 fw-semibold" style={{ background: "#e8effe" }}>
              Hai Pelanggan Setia !
            </span>
            <h2 className="fw-bold text-dark mb-2" style={{ letterSpacing: "-0.5px" }}>
              Selamat Datang di JR Fragrance
            </h2>
            <p className="text-muted fs-5 mb-0">
              Temukan aroma terbaikmu. Silakan pilih menu Product di sebelah kiri untuk melihat katalog parfum yang ingin dibeli.
            </p>
          </div>
          
          <div className="col-md-4 text-center d-none d-md-block">
            <div className="display-1 text-muted opacity-25">✨</div>
          </div>
        </div>
      </div>

      <div className="row g-4 mt-2">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 bg-white" style={{ borderRadius: "12px" }}>
            <div className="text-warning mb-2 fs-3">⭐</div>
            <h6 className="fw-bold text-dark">Original 100%</h6>
            <p className="text-muted small mb-0">Semua produk parfum kami dijamin keasliannya langsung dari distributor resmi.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 bg-white" style={{ borderRadius: "12px" }}>
            <div className="text-success mb-2 fs-3">🚚</div>
            <h6 className="fw-bold text-dark">Pengiriman Cepat</h6>
            <p className="text-muted small mb-0">Pesanan diproses secara instan dan dikemas dengan bubble wrap tebal ekstra aman.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 bg-white" style={{ borderRadius: "12px" }}>
            <div className="text-danger mb-2 fs-3">💬</div>
            <h6 className="fw-bold text-dark">Layanan 24/7</h6>
            <p className="text-muted small mb-0">Butuh rekomendasi aroma? Tim admin kami siap membantu memilih aroma terbaikmu.</p>
          </div>
        </div>
      </div>
    </div>
  )
}