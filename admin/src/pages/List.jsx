import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { backendUrl, currency } from '../App'
import { toast } from 'react-toastify'
import EditModal from '../components/EditModal'

const List = ({ token }) => {

  const [list, setList] = useState([])
  const [editProduct, setEditProduct] = useState(null)

  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list')
      if (response.data.success) {
        setList(response.data.products.reverse())
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        backendUrl + '/api/product/remove',
        { id },
        { headers: { token } }
      )

      if (response.data.success) {
        toast.success(response.data.message)
        fetchList()
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  return (
    <>
      <p className='mb-2 font-medium text-lg'>All Products List</p>

      <div className='flex flex-col gap-2'>

        {/* ------- Table Header ---------- */}
        <div className='hidden md:grid grid-cols-[1fr_3fr_2fr_1fr_1.5fr] items-center py-2 px-3 border bg-gray-100 text-sm font-semibold'>
          <b>Image</b>
          <b>Name</b>
          <b>Category & Colors</b>
          <b>Price</b>
          <b className='text-center'>Actions</b>
        </div>

        {/* ------- Product Rows ---------- */}
        {list.map((item, index) => {
          const displayColours = Array.isArray(item.colours) && item.colours.length > 0
            ? item.colours
            : item.colour
              ? [item.colour]
              : [];

          return (
            <div
              key={index}
              className='grid grid-cols-[1fr_2fr_1fr] md:grid-cols-[1fr_3fr_2fr_1fr_1.5fr] items-center gap-2 py-2 px-3 border text-sm hover:bg-gray-50/80 transition'
            >
              <img className='w-12 h-12 object-cover rounded' src={item.image[0]} alt="" />

              <div>
                <p className='font-medium text-gray-900'>{item.name}</p>
                {item.bestseller && (
                  <span className='inline-block bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded font-medium mt-0.5'>
                    Bestseller
                  </span>
                )}
              </div>

              {/* Category + SubCategory + Colour Varieties */}
              <div className='text-xs leading-4 capitalize'>
                <p className='font-medium text-gray-700'>{item.category}</p>

                {item.subCategory && (
                  <p className='text-gray-500'>
                    {item.subCategory}
                  </p>
                )}

                {displayColours.length > 0 && (
                  <div className='flex flex-wrap gap-1 mt-1'>
                    {displayColours.map((c, i) => (
                      <span
                        key={i}
                        className='inline-block bg-pink-50 text-pink-700 border border-pink-200 text-[10px] px-1.5 py-0.5 rounded'
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <p className='font-semibold text-gray-900'>{currency}{item.price}</p>

              <div className='flex items-center justify-end md:justify-center gap-3'>
                <button
                  type='button'
                  onClick={() => setEditProduct(item)}
                  className='px-3 py-1 bg-blue-50 text-blue-600 border border-blue-200 rounded text-xs hover:bg-blue-600 hover:text-white transition font-medium'
                >
                  Edit
                </button>
                <button
                  type='button'
                  onClick={() => removeProduct(item._id)}
                  className='px-2.5 py-1 bg-red-50 text-red-600 border border-red-200 rounded text-xs hover:bg-red-600 hover:text-white transition font-medium'
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}

      </div>

      {/* EDIT MODAL */}
      {editProduct && (
        <EditModal
          product={editProduct}
          token={token}
          backendUrl={backendUrl}
          onClose={() => setEditProduct(null)}
          onRefresh={fetchList}
        />
      )}
    </>
  )
}

export default List
