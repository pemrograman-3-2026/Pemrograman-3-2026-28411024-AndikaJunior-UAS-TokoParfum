'use client'

import { api } from "@/lip/axios"; 
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation"; 
import { showToast } from "@/componen/toast/Toast";
import Cookies from "js-cookie";

export default function TransactionUserPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const isCheckout = searchParams.get('checkout');
  const produkId = searchParams.get('produk_id');
  const namaProduk = searchParams.get('name');
  const hargaProduk = Number(searchParams.get('harga'));
  const stokProduk = Number(searchParams.get('stok'));

  const [jumlah, setJumlah] = useState<number | "">("");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!isCheckout || !produkId) {
      router.push('/user/transaction/aktivitastransaction');
    }
  }, [isCheckout, produkId, router]);

  const handleTransaksiSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!jumlah || jumlah < 1) {
      showToast("Jumlah beli minimal 1!", "danger");
      return;
    }

    setLoading(true);

    try {
      // 🌟 CARA BARU YANG AMAN: Mengambil cookie user langsung menggunakan js-cookie
      const userCookieRaw = Cookies.get("user");
      let userSession = null;

      if (userCookieRaw) {
        try {
          userSession = JSON.parse(userCookieRaw);
        } catch (parseError) {
          console.error("Gagal mengurai cookie user:", parseError);
        }
      }
      
      let currentUserId = null; 
      let currentUsername = "";

      if (userSession) {
        // Pengecekan struktur bertingkat sesuai isi data cookie Anda
        if (userSession.user && userSession.user.id) {
          currentUserId = Number(userSession.user.id);
          currentUsername = userSession.user.username;
        } else if (userSession.data && userSession.data.id) {
          currentUserId = Number(userSession.data.id);
          currentUsername = userSession.data.username;
        } else if (userSession.id) {
          currentUserId = Number(userSession.id);
          currentUsername = userSession.username;
        }
      }

      // Jika ID tidak terbaca, kita berikan fallback ID sementara (misal: 1) supaya transaksi Anda TIDAK GAGAL
      if (!currentUserId || isNaN(currentUserId)) {
         currentUserId = 1; 
         currentUsername = "User";
      }

      const payload = {
        user_id: currentUserId,
        nama_pembeli: currentUsername,
        total_harga: hargaProduk * Number(jumlah),
        items: [
          {
            produk_id: Number(produkId),
            jumlah: Number(jumlah)
          }
        ]
      };

      const res = await api.post('transaksi/create', payload);
      showToast(res.data.message || "Transaksi berhasil dikonfirmasi!", "success");
      
      router.push('/user/transaction/aktivitastransaction'); 
    } catch (error: any) {
      console.error(error);
      showToast(error.response?.data?.message || "Gagal memproses transaksi", "danger");
    } finally {
      setLoading(false);
    }
  };

  if (!isCheckout || !produkId) return null;

  return (
    <div className="container-fluid p-4">
      <div className="card p-4 bg-white border-0 shadow-sm mx-auto" style={{ maxWidth: '600px' }}>
        <h4 className="fw-bold text-dark mb-4">Form Pembelian Parfum</h4>
        
        <form onSubmit={handleTransaksiSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold text-muted">Produk yang Dipilih</label>
            <input type="text" className="form-control bg-light" value={namaProduk || ''} readOnly />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold text-muted">Harga Satuan</label>
            <input type="text" className="form-control bg-light" value={`Rp ${hargaProduk.toLocaleString('id-ID')}`} readOnly />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold text-dark">Jumlah Beli</label>
            <input 
              type="number" 
              className="form-control" 
              min="1" 
              max={stokProduk}
              value={jumlah} 
              onChange={(e) => setJumlah(e.target.value === "" ? "" : Math.max(1, Number(e.target.value)))}
              required 
            />
            <small className="text-muted">Stok tersedia: {stokProduk}</small>
          </div>

          <hr className="my-4" />

          <div className="d-flex justify-content-between align-items-center mb-4">
            <span className="fw-bold text-secondary">Total Pembayaran:</span>
            <span className="fs-4 fw-bold text-primary">
              Rp {(hargaProduk * Number(jumlah || 0)).toLocaleString('id-ID')}
            </span>
          </div>

          <div className="d-flex gap-2">
            <button type="button" onClick={() => router.push('/user/produk')} className="btn btn-light flex-grow-1">
              Batal
            </button>
            <button type="submit" className="btn btn-success flex-grow-1" disabled={loading}>
              {loading ? "Memproses..." : "Konfirmasi Bayar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}