'use client'

import { api, baseURL } from "@/lip/axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IKategori } from "../kategori/page";
import Image from "next/image"; 

export interface IProduk {
    id : number
    name : String
    harga : number
    stok : number
    image : string 
    description : String
    created_at : String
    updated_at : String
    kategori_id: number 
    kategori : IKategori
}

export default function AdminProductPage() {

    const [products, setProducts] = useState<IProduk[]>([])

    const getData = async () => {
        try {
            const res = await api.get('produk/get-all')
            setProducts (res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    const deleteProduk = async (id: number) => {
        const konfirmasi = window.confirm("Apakah kamu yakin ingin menghapus produk ini?")
        if (konfirmasi) {
            try {
                await api.delete(`produk/delete/${id}`)
                alert("Produk berhasil dihapus")
                getData() 
            } catch (error) {
                console.log("Gagal menghapus produk:", error)
                alert("Gagal menghapus produk")
            }
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div>
            <div className="d-flex justify-content-between">
                <h4>Data Produk</h4>
                <Link href={'/admin/produk/create'}>
                    <button type="button" className="btn btn-primary">Tambah Data Parfume</button>
                </Link>
            </div>

            <table className="table mt-4 table-hover table-striped align-middle">
                <thead>
                    <tr>
                        <td>Nama Parfume</td>
                        <td>Harga</td>
                        <td>Stok</td>
                        <td>Kategori</td>
                        <td>Deskripsi</td>
                        <td>Detail Parfume</td> 
                        <td>Aksi</td>
                    </tr>
                </thead>

                <tbody>
                    {products.map(product => {
                        return (
                            <tr key={product.id}>
                                <td>{product.name}</td>
                                <td>{product.harga}</td>
                                <td>{product.stok}</td>
                                <td>{product.kategori?.name}</td>
                                <td>{product.description}</td>
                                <td><Image width={80} height={80} src={`${baseURL}/image/${product.image}`}alt={String(product.name)} className="rounded object-cover"unoptimized/>
                                </td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <Link href={`/admin/produk/edit?id=${product.id}`}>
                                    <button type="button" className="btn btn-warning">Edit</button>
                                </Link>
                                    <button onClick={() => deleteProduk(product.id)} type="button" className="btn btn-danger">Delete</button>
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