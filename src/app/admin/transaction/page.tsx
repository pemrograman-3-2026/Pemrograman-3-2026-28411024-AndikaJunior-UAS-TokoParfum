'use client' // 🌟 Pengaman agar tidak terjadi build error lagi!

import { api, baseURL } from "@/lip/axios"; 
import { useEffect, useState } from "react";
import { showToast } from "@/componen/toast/Toast";
import Image from "next/image";

export default function AktivitasTransactionPage() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getTransactionHistory = async () => {
    try {
      setLoading(true);
      const res = await api.get('transaksi'); 
      setTransactions(res.data || []);
    } catch (error) {
      console.error(error);
      showToast("Gagal memuat riwayat transaksi", "danger");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTransactionHistory();
  }, []);

  return (
    <div className="container p-4">
      <div className="card p-4 bg-white border-0 shadow-sm mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h4 className="fw-bold text-dark mb-1">Aktivitas & Riwayat Transaksi</h4>
            <p className="text-muted small mb-0">Daftar pesanan parfum yang telah sukses dikonfirmasi.</p>
          </div>
          <button className="btn btn-primary fw-semibold btn-sm px-3" onClick={() => window.location.href = '/user/produk'}>
            + Belanja Lagi
          </button>
        </div>
      </div>

      <div className="card p-4 bg-white border-0 shadow-sm">
        {loading ? (
          <div className="text-center my-4">Membaca data riwayat...</div>
        ) : transactions.length === 0 ? (
          <div className="alert alert-info text-center py-4 mb-0">
            Belum ada riwayat transaksi yang tercatat.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light text-secondary small text-uppercase">
                <tr>
                  <th>ID Transaksi</th>
                  <th>Tanggal</th>
                  <th>Detail Produk</th>
                  <th>Total Bayar</th>
                  <th className="text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((trx: any) => (
                  <tr key={trx.id}>
                    <td className="fw-bold text-dark">#TRX-{trx.id}</td>
                    <td className="text-muted">
                      {trx.created_at ? new Date(trx.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      }) : "1 Jul 2026"}
                    </td>
                    <td>
                      {trx.detail?.map((item: any, index: number) => (
                        <div key={index} className="d-flex align-items-center gap-2 mb-1">
                          {item.produk?.image && (
                            <Image 
                              width={35} 
                              height={35} 
                              src={`${baseURL}/image/${item.produk.image}`} 
                              alt={item.produk.name}
                              className="rounded border object-fit-cover"
                              unoptimized
                            />
                          )}
                          <div>
                            <span className="fw-semibold d-block text-dark" style={{ fontSize: '14px' }}>
                              {item.produk?.name || "Nama Parfum"}
                            </span>
                            <small className="text-muted">Jumlah Qty: {item.jumlah || 1} pcs</small>
                          </div>
                        </div>
                      ))}
                    </td>
                    <td className="fw-bold text-primary">
                      Rp {trx.total_harga?.toLocaleString("id-ID")}
                    </td>
                    <td className="text-center">
                      <span className="badge bg-success text-white px-3 py-2 rounded">
                        {trx.status || "SUCCESS"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}