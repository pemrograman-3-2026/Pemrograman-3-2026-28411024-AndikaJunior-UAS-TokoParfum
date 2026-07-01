'use client'

import { showToast } from "@/componen/toast/Toast"
import { api } from "@/lip/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

export interface IKategori {
    id : number
    name : String
    description : String
    created_at : String
    updated_at : String
}

export default function KategoriPage() {

    const [data, setData] = useState<IKategori[]>([])

    useEffect(() => {
        getData()       
    }, [])

    const getData = async () => {
        try {
            const res = await api.get('kategori/get-all')
            setData(res.data)
             
        } catch (error) {
            console.log(error)
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm("Are You Sure?")

        if (isAgree) {
            try {
                const res = await api.delete(`kategori/delete/${id}`)
                showToast(res.data.message, 'success')
                getData()
            } catch (error : any) {
                showToast(error.response.data.message, 'danger')
            }
        }
    }

    return (
        <div>
            <h4>Data Kategori Parfume</h4>
            <Link href={'/admin/kategori/create'}>
                <button type="button" className="btn btn-primary">Tambah Data Kategori Parfume </button>
            </Link>
            <table className = "table table-hover mt-4">

                <thead>
                    <tr>    
                        <td>Nama Kategori</td>
                        <td>Deskripsi</td>
                        <td>Aksi</td>
                    </tr>
                </thead>

                <tbody>
                    {data.map(d => {
                        return (
                            <tr key={d.id}>
                                <td>{d.name}</td>
                                <td>{d.description}</td>
                                <td>
                                    <div className="d-flex gap-3">
                                        <Link href={`/admin/kategori/edit?id=${d.id}`}>
                                            <button type="button" className="btn btn-warning">Edit</button>
                                        </Link>
                                        <button onClick={() => deleteData(d.id)} type="button" className="btn btn-danger" >Delete</button>
                                    </div>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}