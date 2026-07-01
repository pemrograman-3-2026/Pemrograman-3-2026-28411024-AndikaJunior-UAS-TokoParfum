'use client'

import { showToast } from "@/componen/toast/Toast"
import { api } from "@/lip/axios"
import React, { useState, useEffect } from "react"
import { IKategori } from "../../kategori/page"
import { useRouter } from "next/navigation"

export default function CreateProductPage (){
    const router = useRouter()

    const [name, setName] = useState('')
    const [harga, setHarga] = useState('')
    const [stok, setStok] = useState('')
    const [description, setDescription] = useState('')
    const [categories, setCategories] = useState<IKategori[]>([])
    const [kategoriId, setKategoriId] = useState('')
    const [image, setImage] = useState<File | null>(null)

    const getKategori = async () => {
        try {
            const res = await api.get('kategori/get-all')
            setCategories(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getKategori()
    }, [])

    const onSubmit = async (e : React.SubmitEvent) => {
        e.preventDefault()
        try {
            const formData = new FormData()
            formData.append('name', name)
            formData.append('kategori_id', kategoriId) 
            formData.append('harga', harga.toString())
            formData.append('stok', stok.toString()) 
            formData.append('description', description) 

            if(!image) {
                showToast("Mohon masukkan gambar", "danger");
                return;
            }

            formData.append('image', image)

            const res = await api.post('produk/create', formData)
            showToast(res.data.message, 'success')
            router.push('/admin/produk')
        } catch (error) {
            console.log(error)
        }
     }

     const handlefilechange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const fileSelected = e.target.files ? e.target.files[0] : null
        setImage(fileSelected)
     }

    return (
        <div>
            <h4>Input Produk</h4>
            <form onSubmit={onSubmit}>
                <div className="mb-3">
                    <label className="form-label small fw-semibold">Nama Produk</label>
                    <input 
                        type="text"
                        name="name"
                        className="form-control form-control-sm py-2"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label small fw-semibold">Kategori</label>
                    <select 
                        name="kategoriId" 
                        className="form-select form-select-sm py-2" 
                        onChange={e => setKategoriId(e.target.value)}
                        value={kategoriId}
                        required
                    >
                        <option disabled value="">Pilih Kategori</option>
                        {categories.map(kategori => {
                            return (
                                <option key={kategori.id} value={kategori.id}>
                                    {kategori.name}
                                </option>
                            )
                        })}              
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label small fw-semibold">Harga</label>
                    <input 
                        type="number"
                        name="harga"
                        className="form-control form-control-sm py-2"
                        value={harga}
                        onChange={(e) => setHarga(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label small fw-semibold">Stok</label>
                    <input 
                        type="number"
                        name="stok"
                        className="form-control form-control-sm py-2"
                        value={stok}
                        onChange={(e) => setStok(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label small fw-semibold">Description</label>
                    <input 
                        type="text"
                        name="description"
                        className="form-control form-control-sm py-2"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label small fw-semibold">Foto Produk</label>
                    <input 
                        type="file" 
                        name="image"
                        className="form-control form-control-sm py-2" 
                        onChange={handlefilechange}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary">Save</button>
                <button type="button" className="btn btn-light px-4" onClick={() => router.push('/admin/produk')}>Batal</button>

            </form>
        </div>
    )
}