'use client'

import { showToast } from "@/componen/toast/Toast"
import { api } from "@/lip/axios"
import React, { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

export default function EditProdukPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const id = searchParams.get('id') 

    const [name, setName] = useState('')
    const [harga, setHarga] = useState('')
    const [stok, setStok] = useState('')
    const [description, setDescription] = useState('')
    const [categories, setCategories] = useState<any[]>([])
    const [kategoriId, setKategoriId] = useState('')
    const [image, setImage] = useState<File | null>(null)

    const getKategori = async () => {
        try {
            const res = await api.get('kategori/get-all')
            setCategories(res.data)
        } catch (error) {
            console.log("Gagal memuat kategori:", error)
        }
    }

    const getProductDetail = async () => {
        try {
            const res = await api.get(`produk/get/${id}`)
            const data = res.data
            setName(data.name)
            setHarga(data.harga.toString())
            setStok(data.stok.toString())
            setDescription(data.description)
            setKategoriId(data.kategori_id.toString())
        } catch (error) {
            console.log("Gagal memuat detail produk:", error)
        }
    }

    useEffect(() => {
        getKategori()
        if (id) getProductDetail()
    }, [id])

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        try {
            const formData = new FormData()
            formData.append('name', name)
            formData.append('kategori_id', kategoriId)
            formData.append('harga', harga)
            formData.append('stok', stok)
            formData.append('description', description)

            if (image) {
                formData.append('image', image)
            }

            const res = await api.put(`produk/update/${id}`, formData)
            showToast(res.data.message || "Produk berhasil diperbarui", 'success')
            router.push('/admin/produk') 
        } catch (error) {
            console.log(error)
            showToast("Gagal mengubah produk", "danger")
        }
    }

    return (
        <div className="container-fluid">
            <div className="card p-4 bg-white border-0 shadow-sm">
                <h4 className="fw-bold text-dark mb-4">Form Edit Produk</h4>
                
                <form onSubmit={onSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Nama Produk</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Kategori</label>
                        <select 
                            className="form-select" 
                            onChange={e => setKategoriId(e.target.value)} 
                            value={kategoriId} 
                            required
                        >
                            <option value="">Pilih Kategori</option>
                            {categories.map((kat: any) => (
                                <option key={kat.id} value={kat.id}>{kat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Harga</label>
                        <input 
                            type="number" 
                            className="form-control" 
                            value={harga} 
                            onChange={(e) => setHarga(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Stok</label>
                        <input 
                            type="number" 
                            className="form-control" 
                            value={stok} 
                            onChange={(e) => setStok(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Description</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={description} 
                            onChange={(e) => setDescription(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Ganti Foto Produk (Opsional)</label>
                        <input 
                            type="file" 
                            className="form-control" 
                            onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)} 
                        />
                    </div>

                    <div className="d-flex gap-2 mt-4">
                        <button type="submit" className="btn btn-primary px-4">Update Data</button>
                        <button type="button" className="btn btn-light px-4" onClick={() => router.push('/admin/produk')}>Batal</button>
                    </div>
                </form>
            </div>
        </div>
    )
}