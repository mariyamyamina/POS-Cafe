import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icons } from '../../constants/icons'
import { COLORS } from '../../constants/colors'
import { inventoryCategories, getStockStatus } from '../../data/inventoryData'
import PageNavbar from '../../components/common/PageNavbar'
import DeleteConfirmModal from './DeleteConfirmModal'
import { useSelector } from 'react-redux'
import { selectAllItems } from '../../store/inventorySlice'
import {toast} from 'react-toastify'
import { useFormState } from '../../hooks/useFormState'

const UNITS = ['Cup', 'Glass', 'Bowl', 'Pcs', 'Plate', 'Piece', 'Pack', 'Bottle']
const SUPPLIERS = ['Bean & Brew Supplies', 'Fresh Farm Co.', 'Ocean Harvest', 'Golden Grain', 'Select supplier']

const Field = ({ label, required, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-gray-700">
      {label}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
    {children}
  </div>
)

const inputCls = `
  w-full h-9 px-4 border border-gray-200 rounded-lg text-xs text-gray-800
  focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400
  placeholder:text-gray-400 bg-white
`

const selectCls = `
  w-full h-9 px-4 border border-gray-200 rounded-lg text-xs text-gray-800
  focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400
  bg-white appearance-none cursor-pointer
`

// Auto-generate next item code
const genCode = (items = []) => {
  const maxId = Math.max(
    100,
    ...items.map(item => Number(item.id))
  )

  return String(maxId + 1)
}


const InventoryFormPage = ({ mode = 'add', initialData = null, onSave, onDelete }) => {
  const navigate = useNavigate()
  const fileRef = useRef(null)
  const isEdit = mode === 'edit'
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const items = useSelector(selectAllItems)



  const {form , setForm , errors , setErrors , updateField} = useFormState ({
    id: initialData?.id ?? genCode(items),
    name: initialData?.name ?? '',
    description: initialData?.description ?? '',
    category: initialData?.category ?? '',
    price: initialData?.price ?? '',
    unit: initialData?.unit ?? '',
    inStock: initialData?.inStock ?? '',
    purchased: initialData?.purchased ?? '',
    sold: initialData?.sold ?? '',
    supplier: initialData?.supplier ?? '',
    image: initialData?.image ?? '',
    imagePreview: initialData?.image ?? '',
    lastUpdated:initialData?.lastUpdated??new Date().toISOString(),
})

  const handleImage = (e) => {
    const file = e.target.files?.[0]

    if (!file) return

    const maxSize = 2 * 1024 * 1024 // 2 MB

    if (file.size > maxSize) {
      alert('Image size must be less than 2 MB')
      e.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onloadend = () => {
      setForm(prev => ({
        ...prev,
        image: reader.result,
        imagePreview: reader.result,
      }))
    }

    reader.readAsDataURL(file)
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Item name is required'
    if (!form.category) e.category = 'Category is required'
    if (!form.price) e.price = 'Price is required'
    if (!form.unit) e.unit = 'Unit is required'
    if (form.inStock === '') e.inStock = 'Stock quantity is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    const now = new Date().toISOString()
    onSave({
      ...form,
      price: parseFloat(form.price) || 0,
      inStock: parseInt(form.inStock) || 0,
      purchased: parseInt(form.inStock) || 0,
      sold: 0,
      lastUpdated:now,
    })

    toast.success(isEdit ? 'Item Updated Successfully' : 'Item Added Successfully',{ position:"top-center"})
    navigate('/inventory')
  }


  const autoStatus = getStockStatus(parseInt(form.inStock) || 0)

  return (
    <div className="min-h-full flex flex-col" style={{ background: COLORS.gray[50] }}>
      <PageNavbar title="Inventory" />

      <div className="flex-1 p-3 sm:p-6 overflow-auto">

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs">
          <button
            onClick={() => navigate('/inventory')}
            className="font-semibold hover:underline text-primary"
          >
            Inventory
          </button>
          <Icons.chevronRight className="w-4 h-4 text-gray-400" />
          <span className="text-text font-medium">
            {isEdit ? 'Edit Inventory' : 'Add Inventory'}
          </span>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm max-w-full mx-auto">

          {/* Title */}
          <div className="text-center pt-5">
            <h1 className="text-xl font-bold text-text">
              {isEdit ? 'Edit Inventory' : 'Add New Item'}
            </h1>
            <p className="text-sm mt-1 text-primary font-bold">
              {isEdit ? 'Update the details of the inventory item' : 'Add a new item to your inventory'}
            </p>
            <div className="w-[80%] h-px bg-gray-100 mx-auto mt-4"></div>
          </div>

          <div className="p-5 sm:p-8 flex flex-col gap-6">

            {/* Row 1: Item Code + Item Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Item Code">
                <input
                  readOnly
                  value={form.id}
                  className={`${inputCls} bg-gray-50 text-primary font-semibold cursor-not-allowed text-xs`}
                />
                <p className="text-xs text-text -mt-0.5">Auto-generated</p>
              </Field>

              <Field label="Item Name" required>
                <input
                  value={form.name}
                  onChange={e => updateField('name', e.target.value)}
                  placeholder="Enter item name"
                  className={`${inputCls} ${errors.name ? 'border-red-300 ring-red-100' : ''} placeholder:text-primary font-semibold text-primary`}
                />
                {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
              </Field>
            </div>

            {/* Row 2: Image + Description */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              <Field label="Item Image">
                <div
                  onClick={() => fileRef.current?.click()}
                  className="h-[130px] border-2 border-dashed border-gray-200 rounded-lg cursor-pointer hover:border-purple-300 transition-colors overflow-hidden"
                >
                  {form.imagePreview ? (
                    <div className="flex items-center gap-4 p-4">
                      <img
                        src={form.imagePreview}
                        alt="preview"
                        className="w-20 h-20 object-contain rounded-lg border border-gray-100"
                        onError={e => { e.target.style.display = 'none' }}
                      />
                      <div>
                        <button
                          className="flex items-center gap-1.5 text-xs font-semibold"
                          style={{ color: COLORS.primaryLight }}
                          onClick={e => { e.stopPropagation(); fileRef.current?.click() }}
                        >
                          <Icons.image className="w-4 h-4" />
                          Change Image
                        </button>
                        <p className="text-xs text-primary font-semibold mt-1">PNG, JPG or WEBP (Max. 2MB)</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-6 gap-2 text-gray-400">
                      <Icons.upload className="w-7 h-7" style={{ color: COLORS.primaryLight }} />
                      <p className="text-xs font-medium text-gray-600">Click to upload or drag and drop</p>
                      <p className="text-xs text-primary font-semibold">PNG, JPG or WEBP (Max. 2MB)</p>
                    </div>
                  )}
                </div>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
              </Field>

              <Field label="Item Description">
                <textarea
                  value={form.description}
                  onChange={e => updateField('description', e.target.value)}
                  placeholder="Enter item description"
                  className="h-[130px] w-full px-4 py-3 border border-gray-200 rounded-lg text-xs text-primary font-semibold focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 placeholder:text-primary font-semibold resize-none"
                />
              </Field>
            </div>

            {/* Row 3: Category + Price */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Category" required>
                <div className="relative">
                  <select
                    value={form.category}
                    onChange={e => updateField('category', e.target.value)}
                    className={`${selectCls} ${errors.category ? 'border-red-300' : ''} text-primary font-semibold`}
                  >
                    <option value="" >Select category</option>
                    {inventoryCategories.slice(1).map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▾</span>
                </div>
                {errors.category && <p className="text-xs text-red-500">{errors.category}</p>}
              </Field>

              <Field label="Price" required>
                <div className="relative">
                  <input
                    type="number"
                    value={form.price}
                    onChange={e => updateField('price', e.target.value)}
                    placeholder="Enter price"
                    min="0"
                    step="0.01"
                    className={`${inputCls} pr-14 ${errors.price ? 'border-red-300' : ''} placeholder:text-primary font-semibold text-primary`}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-primary font-semibold">
                    {parseFloat(form.price) ? parseFloat(form.price).toFixed(2) : '0.00'}
                  </span>
                </div>
                {errors.price && <p className="text-xs text-red-500">{errors.price}</p>}
              </Field>
            </div>

            {/* Row 4: Unit + In Stock */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Unit" required>
                <div className="relative">
                  <select
                    value={form.unit}
                    onChange={e => updateField('unit', e.target.value)}
                    className={`${selectCls} ${errors.unit ? 'border-red-300' : ''} text-primary font-semibold`}
                  >
                    <option value="">Select unit</option>
                    {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▾</span>
                </div>
                {errors.unit && <p className="text-xs text-red-500">{errors.unit}</p>}
              </Field>

              <Field label="In Stock" required>
                <div className="relative">
                  <input
                    type="number"
                    value={form.inStock}
                    onChange={e => updateField('inStock', e.target.value)}
                    placeholder="Enter stock quantity"
                    min="0"
                    className={`${inputCls} pr-10 ${errors.inStock ? 'border-red-300' : ''} placeholder:text-primary font-semibold text-primary`}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-primary font-semibold">
                    {form.inStock || '0'}
                  </span>
                </div>
                {errors.inStock && <p className="text-xs text-red-500">{errors.inStock}</p>}
              </Field>
            </div>

            {/* Row 5: Status (auto) + Supplier */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Status">
                <div className="relative">
                  <input
                    readOnly
                    value={autoStatus}
                    className={`${inputCls} cursor-not-allowed bg-gray-50 pr-8 text-primary font-semibold`}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▾</span>
                </div>
                <p className="text-xs text-gray-400 -mt-0.5" style={{ color: COLORS.primaryLight }}>
                  Status is auto-populated based on In Stock quantity.
                </p>
              </Field>

              <Field label="Supplier">
                <div className="relative">
                  <select
                    value={form.supplier}
                    onChange={e => updateField('supplier', e.target.value)}
                    className={`${selectCls} text-primary font-semibold`}
                  >
                    <option value="">Select supplier</option>
                    {SUPPLIERS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▾</span>
                </div>
              </Field>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {navigate('/inventory')
                  toast.info(isEdit ? "Item Update Cancelled" : "Item Creation Cancelled" , {position : "top-center"})
                }
                }
                className="h-11 px-8 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="h-11 px-8 rounded-lg text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition-opacity hover:opacity-90"
                style={{ background: COLORS.gradient }}
                
              >
                <Icons.save className="w-4 h-4" />
                {isEdit ? 'Update' : 'Save'}
              </button>

              {isEdit && onDelete && (
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="h-11 px-6 rounded-lg border-2 border-red-300 text-red-500 text-xs font-semibold flex items-center gap-2 hover:bg-red-50 transition-colors"
                >
                  <Icons.delete className="w-4 h-4" />
                  Delete
                </button>
              )}
            </div>

          </div>
        </div>
      </div>

      <DeleteConfirmModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          onDelete(form.id)
          navigate('/inventory')
        }}
      />
    </div>
  )
}

export default InventoryFormPage
