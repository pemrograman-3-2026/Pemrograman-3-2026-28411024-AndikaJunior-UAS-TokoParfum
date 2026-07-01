'use client'

import { showToast } from "@/componen/toast/Toast"
import { api } from "@/lip/axios"
import React, { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

export default function EditCategoryPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const id = searchParams.get('id') 

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')

    const getCategoryDetail = async () => {
        try {
            const res = await api.get(`kategori/get/${id}`) 
            const data = res.data
            setName(data.name || '')
            setDescription(data.description || '')
        } catch (error) {
            console.log("Gagal memuat detail kategori:", error)
            showToast("Gagal memuat detail kategori", "danger")
        }
    }

    useEffect(() => {
        if (id) getCategoryDetail()
    }, [id])

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        try {
            const payload = {
                name: name,
                description: description
            }

            const res = await api.put(`kategori/update/${id}`, payload) 
            
            showToast(res.data.message || "Kategori berhasil diperbarui", 'success')
            
            router.push('/admin/kategori') 
        } catch (error: any) {
            console.error("Detail Error Backend:", error.response?.data || error.message)
            const errorMsg = error.response?.data?.message || "Gagal mengubah kategori"
            showToast(errorMsg, "danger")
        }
    }

    return (
        <div className="container-fluid">
            <div className="card p-4 bg-white border-0 shadow-sm">
                <h4 className="fw-bold text-dark mb-4">Form Edit Kategori</h4>
                
                <form onSubmit={onSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Nama Kategori</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Deskripsi</label>
                        <textarea 
                            className="form-control" 
                            rows={4}
                            value={description} 
                            onChange={(e) => setDescription(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="d-flex gap-2 mt-4">
                        <button type="submit" className="btn btn-primary px-4">Update Data</button>
                        <button type="button" className="btn btn-light px-4" onClick={() => router.push('/admin/kategori')}>Batal</button>
                    </div>
                </form>
            </div>
        </div>
    )
}