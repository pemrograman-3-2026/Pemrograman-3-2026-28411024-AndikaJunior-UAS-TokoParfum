'use client'

import { api, baseURL } from "@/lip/axios";
import { useEffect, useState } from "react";
import Image from "next/image";
import { IKategori } from "../kategori/page";
import Link from "next/link"; 

export interface IProduk {
  id: number
  name: string
  harga: number
  stok: number
  image: string
  description: string
  created_at: string
  updated_at: string
  kategori_id: number
  kategori: IKategori
}

export default function DashboardUser() {
  const [products, setProducts] = useState<IProduk[]>([])


  const getData = async () => {
    try {
      const res = await api.get('produk/get-all')
      setProducts(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div className="container-fluid p-4">
      
      <div className="card p-4 mb-4 bg-white border-0 shadow-sm">
        <h4 className="fw-bold text-dark mb-1">Selamat Datang di JR Fragrance</h4>
        <p className="text-muted mb-0">
          Silakan lihat katalog produk parfum kami di bawah ini untuk melakukan pembelian 
        </p>
      </div>
      <div className="card p-4 bg-white border-0 shadow-sm">
        <h5 className="fw-bold text-dark mb-3">Katalog Produk</h5>
        
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Nama Parfume</th>
                <th>Harga</th>
                <th>Stok</th>
                <th>Kategori</th>
                <th>Deskripsi</th>
                <th>Detail Parfume</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td className="fw-semibold">{product.name}</td>
                  <td>Rp.{product.harga.toLocaleString('id-ID')}</td>
                  <td>{product.stok}</td>
                  <td>{product.kategori.name}</td>
                  <td>{product.description}</td>
                  <td><Image 
                        width={70} 
                        height={70} 
                        src={`${baseURL}/image/${product.image}`}
                        alt={product.name} 
                        className="rounded border"
                        unoptimized
                      />
                  </td>
                  <td className="text-center">
                    <Link 
  href={`/user/transaction?checkout=true&produk_id=${product.id}&name=${encodeURIComponent(product.name)}&harga=${product.harga}&stok=${product.stok}`}
  className="btn btn-primary btn-sm px-3"
>
  Beli
</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {products.length === 0 && (
          <p className="text-center text-muted my-4">Belum ada data produk.</p>
        )}
      </div>

    </div>
  )
}