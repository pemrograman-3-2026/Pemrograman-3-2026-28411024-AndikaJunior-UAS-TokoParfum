'use client'
import { showToast } from "@/componen/toast/Toast"
import { api } from "@/lip/axios"
import { useRouter } from "next/navigation"
import React, { useState } from "react"

export default function CreateKategoriPage (){
    
    const router = useRouter()
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')

    const onSubmit = async (e: React.SubmitEvent) => {

        e.preventDefault()
        try {
            const res = await api.post('kategori/create',{
                name,
                description
            })

            router.push('/admin/kategori')
            router.refresh()

            showToast(res.data.message, 'success')
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <h4>Input Kategori</h4>
            <form onSubmit={onSubmit}>
                <div className="mb-3">
                    <label className="from-label small fw-semibold">Nama Kategori</label>
                    <input 
                    type="text"
                    name="name"
                    className="form-control form-control-sm py-2"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    ></input>
                </div>
                <div className="mb-3">
                    <label className="from-label small fw-semibold">Description</label>
                    <input 
                    type="text"
                    name="description"
                    className="form-control form-control-sm py-2"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    ></input>
                </div>
                <button type="submit" className="btn btn-primary">Save</button>
                <button type="button" className="btn btn-light px-4" onClick={() => router.push('/admin/kategori')}>Batal</button>
            </form>
        </div>
    )
}