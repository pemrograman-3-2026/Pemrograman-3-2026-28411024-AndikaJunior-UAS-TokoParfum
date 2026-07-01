'use client'

import { api } from "@/lip/axios"
import { useEffect, useState } from "react"

export interface IKategori {
    id: number
    name: string
    description: string
}

export default function UserKategoriPage() {
    const [categories, setCategories] = useState<IKategori[]>([])
    
    const getData = async () => {
        try {
            const res = await api.get('kategori/get-all')
            setCategories(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])
    
    return (
        <div className="p-3">
            <h4 className="mb-3 text-dark fw-bold">Data Kategori</h4>
            <h6 className="mb-3 text-dark">Pilih Kategori Parfum yang ada di katalog Jr'Fragrance</h6>
            <div className="table-responsive">
                <table className="table table-striped align-middle">
                    <thead>
                        <tr>
                            <th style={{ width: "80px" }}>No</th>
                            <th>Nama Kategori</th>
                            <th>Deskripsi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((kategori, index) => (
                            <tr key={kategori.id}>
                                <td>{index + 1}</td>
                                <td className="fw-semibold">{kategori.name}</td>
                                <td className="text-muted">{kategori.description}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}