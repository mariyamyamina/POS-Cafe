import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'

import PageNavbar from '../common/PageNavbar'
import { selectAllItems } from '../../store/inventorySlice'
import { COLORS } from '../../constants/colors'
import { Icons } from '../../constants/icons'
import { toast } from 'react-toastify'
import { useFormState } from '../../hooks/useFormState'
import ActionConfirmModal from '../modals/ActionConfirmModal'
import ACTION_CONFIG from './ActionBtns'
// import { receiveItemFromRequest } from '../../store/inventorySlice'
import { saveRequest, selectAllRequests, updateRequest } from '../../store/itemRequestSlice'
import { selectRequestWithStatus } from '../../store/itemRequestSlice'
import getRequestStatus from '../../utils/getRequestStatus'


const ItemRequestFormPage = ({
  mode = 'add',
  initialData = null,
  onSave,
  onDelete
}) => {
  const navigate = useNavigate()

  const isEdit = mode === 'edit'

  const inventoryItems = useSelector(selectAllItems) ?? []
  const dispatch = useDispatch()

  const data = useSelector(selectRequestWithStatus)
  console.log(data)

  const [confirmModal, setConfirmModal] = useState({
    open: false,
    type: null,
  })

  const openConfirm = (type) => {
    setConfirmModal({
      open: true,
      type,
    })
  }

  const config = ACTION_CONFIG[confirmModal.type] || {}

  const handleConfirm = () => {
    const type = confirmModal.type

    if (type === 'save') {
      handleSave()
    }

    if (type === 'submit') {
      handleSave()
    }

    if (type === 'delete') {
      handleDelete()
    }

    if (type === 'cancel') {
      handleCancel()
    }

    setConfirmModal({ open: false, type: null })
  }

  const today = new Date().toISOString()

  const todayDate = new Date()

  const tomorrow = new Date(todayDate)
  tomorrow.setDate(todayDate.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  const generateId = (items = []) => {
    const nums = items
      .map(i => parseInt(i.id?.replace('REQ-', '')) || 0)

    const next = (nums.length ? Math.max(...nums) : 0) + 1

    return `REQ-${String(next).padStart(5, '0')}`
  }

  const requests = useSelector(selectAllRequests)

  const { form, setForm, errors, setErrors, updateField } = useFormState({
    id: initialData?.id || generateId(requests),
    subject: initialData?.subject || '', //Fill existing values for add empty values
    requestedBy: initialData?.requestedBy || '',
    requestedDate:
      initialData?.requestedDate ||
      today,

    createdAt: initialData?.createdAt || new Date().toISOString(),

    expectingDelivery:
      initialData?.expectingDelivery || '',


    items:
      initialData?.items || [
        {
          itemName: '',
          quantity: 1,
          expectedDate: today,
        },
      ],
  })

  const storedRequest = requests.find(r => r.id === form.id)

  const currentStatus = storedRequest
    ? getRequestStatus(
      storedRequest.requestedDate,
      storedRequest.expectingDelivery,
      storedRequest.isCancelled
    )
    : getRequestStatus(
      form.requestedDate,
      form.expectingDelivery,
      form.isCancelled
    )

  const isCancelled = currentStatus === 'Cancelled'
  const isEditable = currentStatus === 'Pending' && !isCancelled
  const isFinal = ['Received', 'Cancelled'].includes(currentStatus)
  const isLocked = isFinal

  //used to update specific row
  const updateItemRow = (index, key, value) => {
    setForm(prev => ({
      ...prev,
      items: prev.items.map((row, i) =>
        i === index
          ? { ...row, [key]: value }
          : row
      ),
    }))
  }

  const addItemRow = () => {
    setForm(prev => ({
      ...prev,
      items: [
        ...prev.items,
        {
          itemName: '',
          quantity: 1,
          expectedDate: today,
        },
      ],
    }))
  }

  const removeItemRow = index => {
    setForm(prev => ({
      ...prev,
      items: prev.items.filter(
        (_, i) => i !== index
      ),
    }))
  }


  const getNextId = (items = []) => {
    const nums = items
      .map(i => parseInt(i.id?.replace('REQ-', '')) || 0)
      .filter(n => !isNaN(n))

    const next = (nums.length ? Math.max(...nums) : 0) + 1

    return `REQ-${String(next).padStart(5, '0')}`
  }

  const handleSave = () => {
    debugger;
    if (!validate()) return

    debugger;

    const finalData = {
      ...form,
      id: isEdit ? form.id : getNextId(requests),
      createdAt: form.createdAt || new Date().toISOString(),
    }

    console.log(finalData.requestedDate)
    dispatch(saveRequest(finalData))
    navigate('/item_request')
  }

  const handleDelete = () => {
    if (!onDelete) return

    onDelete(form.id)
    navigate('/item_request')
  }

  const handleCancel = () => {
    if (isEdit) {
      const cancelledData = {
        ...form,
        isCancelled: true,
      }

      dispatch(updateRequest(cancelledData))

      toast.info("Item Update Cancelled", {
        position: "top-center"
      })
    } else {
      toast.info("Item Creation Cancelled", {
        position: "top-center"
      })
    }

    navigate('/item_request')
  }



  const validate = () => {
    const e = {}

    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.requestedBy) e.requestedBy = 'Requested By is required'
    if (!form.requestedDate) e.requestedDate = 'Requested Date is Required'
    if (!form.expectingDelivery) e.expectingDelivery = 'Expecting Delivery Date is Required'

    const itemErrors = []

    form.items.forEach((item, index) => {
      const rowError = {}

      if (!item.itemName) {
        rowError.itemName = 'Select an item'
      }

      if (!item.quantity || item.quantity <= 0) {
        rowError.quantity = 'Quantity must be greater than 0'
      }

      if (!item.expectedDate) {
        rowError.expectedDate = 'Expected date is required'
      }


      itemErrors[index] = rowError
    })
    if (itemErrors.some(err => Object.keys(err).length > 0)) {
      e.items = itemErrors
    }

    setErrors(e)
    return Object.keys(e).length === 0
  }

  return (
    <div
      className="min-h-full"
      style={{ background: COLORS.gray[50] }}
    >
      <PageNavbar
        title="Item Request"
      />

      <div className="flex items-center gap-1.5  ml-7 text-xs">
        <button
          onClick={() => navigate('/item_request')}
          className="font-semibold hover:underline text-primary"
        >
          Item Request
        </button>
        <Icons.chevronRight className="w-4 h-4 text-gray-400" />
        <span className="text-text font-medium">
          {isEdit ? 'Edit Item Request' : 'Add Item Request'}
        </span>
      </div>

      <div className="bg-white rounded-lg border border-gray-100 shadow-sm m-5">
        {/* Header */}
        <div className="px-6 pt-5">
          <h2 className="text-md font-bold">
            Request Information
          </h2>
        </div>

        {/* Request Info */}

        <div className="p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Request ID */}
          <div>
            <label className="text-xs font-bold">
              Request ID
            </label>

            <input
              value={form.id}
              disabled
              className="w-full h-9 border rounded-md text-xs text-primary px-3 mt-2 bg-gray-50 cursor-not-allowed"
            />
          </div>

          {/* Subject */}
          <div>
            <label className="text-xs font-bold">
              Subject
            </label>

            <input
              value={form.subject}
              onChange={e =>
                updateField('subject', e.target.value)
              }
              disabled={!isEditable}
              placeholder='Enter Subject'
              className="w-full h-9 border rounded-md px-3 mt-2 placeholder:text-primary text-primary text-xs focus:outline-none"
            />
            {errors.subject && <p className='text-xs text-red-500'>{errors.subject}</p>}
          </div>

          {/* Requested By */}
          <div>
            <label className="text-xs font-bold">
              Requested By
            </label>

            <input
              value={form.requestedBy}
              onChange={e =>
                updateField(
                  'requestedBy',
                  e.target.value
                )
              }
              disabled={!isEditable}
              className="w-full h-9 border rounded-md px-3 mt-2  text-primary text-xs focus:outline-none"
            />
            {errors.requestedBy && <p className='text-xs text-red-500'>{errors.requestedBy}</p>}
          </div>

          {/* Requested Date */}
          <div>
            <label className="text-xs font-bold">
              Requested Date
            </label>

            <input
              type="date"
              value={form.requestedDate?.split('T')[0] || ''}
              onChange={e =>
                updateField(
                  'requestedDate',
                  e.target.value
                )
              }
              readOnly
              disabled={!isEditable}

              className="w-full h-9 border rounded-lg px-3 mt-2 text-primary text-xs focus:outline-none cursor-not-allowed"
            />
            {errors.requestedDate && <p className='text-xs text-red-500'>{errors.requestedDate}</p>}
          </div>

          {/* Expected Delivery */}
          <div>
            <label className="text-xs font-bold">
              Expected Delivery
            </label>

            <input
              type="date"
              value={form.expectingDelivery}
              min={minDate}
              onChange={e =>
                updateField(
                  'expectingDelivery',
                  e.target.value
                )
              }
              disabled={!isEditable}
              className="w-full h-9 border rounded-lg px-3 mt-2 text-xs text-primary focus:outline-none"
            />
            {errors.expectingDelivery && <p className='text-xs text-red-500'>{errors.expectingDelivery}</p>}
          </div>

          {/* Status */}
          <div>
            <label className="text-xs font-bold">
              Status
            </label>

            <div className='text-xs text-primary border border-gray-100 h-9 w-full rounded-lg px-3 mt-2 flex items-center cursor-not-allowed bg-gray-50 focus:outline-none'>

              {currentStatus}
            </div>

          </div>

        </div>

      </div>

      <div className="bg-white rounded-lg border border-gray-100 shadow-sm m-5">
        <div className="border-t px-6 py-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">
              Items
            </h3>

            <button
              onClick={addItemRow}
              className="px-4 h-9 rounded-md text-white text-xs flex items-center justify-center bg-primary"
            >
              <Icons.add className='w-5 h-5 mr-2' />
              Add Item
            </button>
          </div>

          <div className="space-y-0">

            {/* Header FIRST */}

            <div className=" grid md:grid-cols-7  gap-4 bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-3 ">
              <div className="col-span-2 text-xs font-bold text-primary">
                Item Name
              </div>

              <div className="col-span-2 text-xs font-bold text-primary">
                Quantity
              </div>

              <div className="col-span-2 text-xs font-bold text-primary">
                Expected Date
              </div>

              <div className="text-xs font-bold text-primary text-center">
                Action
              </div>
            </div>

            {/* Data  */}
            {form.items.map((row, index) => (
              <div
                key={index}
                className="grid md:grid-cols-7  gap-4 border-x border-b border-gray-200 px-4 py-3 items-center"
              >
                {/* Item Name */}
                <div className='col-span-2  relative'>

                  <select
                    value={row.itemName}
                    onChange={e =>
                      updateItemRow(index, 'itemName', e.target.value)
                    }
                    disabled={!isEditable}
                    className="h-9 border rounded-lg px-3 text-xs text-primary w-full focus:outline-none appearance-none"
                  >
                    <option value="">Select Item</option>
                    {inventoryItems.map(item => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▾</span>

                  {errors.items?.[index]?.itemName && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.items[index].itemName}
                    </p>
                  )}
                </div>

                {/* Quantity */}
                <div className='col-span-2'>
                  <input
                    type="number"
                    min="1"
                    value={row.quantity}
                    onChange={e =>
                      updateItemRow(
                        index,
                        'quantity',
                        Number(e.target.value)
                      )
                    }
                    disabled={!isEditable}
                    className="h-9 border rounded-lg px-3 text-xs text-primary w-full focus:outline-none"
                  />
                  {errors.items?.[index]?.quantity && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.items[index].quantity}
                    </p>
                  )}
                </div>

                {/* Expected Date */}
                <div className='col-span-2'>
                  <input
                    type="date"
                    value={row.expectedDate}
                    min={minDate}
                    onChange={e =>
                      updateItemRow(
                        index,
                        'expectedDate',
                        e.target.value
                      )
                    }
                    disabled={!isEditable}
                    className="h-9 border rounded-lg px-3 text-xs text-primary w-full focus:outline-none"
                  />
                  {errors.expectingDelivery && <p className='text-xs text-red-500'>{errors.expectingDelivery}</p>}
                </div>

                {/* Delete */}
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => removeItemRow(index)}
                    disabled={!isEditable}
                  > 
                    <Icons.delete className="w-6 h-6 text-red-500" />
                  </button>
                </div>
              </div>
            ))}

          </div>
        </div>

        <div className="border-t p-5 flex justify-center gap-3">

          {mode === 'edit' && (
            <button
              onClick={() => {
                openConfirm('delete')
              }}
              className="h-10 px-5 rounded-md border border-red-300 text-red-600 text-sm"
            >
              Delete
            </button>
          )}

          <button
            onClick={() => {
              if (isLocked) {
                toast.error(`Cannot cancel. Request is already ${currentStatus}`, {
                  position: "top-center",
                })
                navigate('/item_request')
                return
              }
              
              openConfirm('cancel')
            }}
            className="h-10 px-5 rounded-md border text-sm"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              if (isLocked) {
                toast.error(`Cannot save. Request is already ${currentStatus}`, {
                  position: "top-center",
                })
                return
              }

              openConfirm('save')
            }}

            className={`h-10 px-5 rounded-md text-white flex justify-center items-center text-sm ${isLocked ? 'bg-gray-300 cursor-not-allowed' : 'bg-primary'
              }`}>

            <Icons.save className='w-5 h-5 mr-3' />
            {isEdit ? 'Update' : 'Save'}
          </button>

          <button
            onClick={() => {
              if (isLocked) {
                toast.error(`Cannot submit. Request is ${currentStatus}`, {
                  position: "top-center",
                })
                return
              }

              openConfirm('submit')
            }}

            className={`h-10 px-5 rounded-md text-white flex justify-center items-center text-sm ${isLocked ? 'bg-gray-300 cursor-not-allowed' : 'bg-primary'
              }`}>

            <Icons.submitArrow className='w-5 h-5 mr-3' />
            Submit Request
          </button>

        </div>

      </div>

      <ActionConfirmModal
        open={confirmModal.open}
        title={config.title}
        message={config.message}
        icon={config.icon}
        confirmText={config.confirmText}
        confirmColor={config.color}
        onClose={() => setConfirmModal({ open: false, type: null })}
        onConfirm={handleConfirm}
      />

    </div>


  )
}

export default ItemRequestFormPage