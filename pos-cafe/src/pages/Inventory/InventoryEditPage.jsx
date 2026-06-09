import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { updateItem, deleteItem, selectItemById } from '../../store/inventorySlice'
import InventoryFormPage from '../../components/inventory/InventoryFormPage'

const InventoryEditPage = () => {
  const { id }    = useParams()
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const item      = useSelector(state => selectItemById(state, id))

  if (!item) {
    return (
      <div className="flex items-center justify-center min-h-full text-gray-400 text-sm">
        Item not found.{' '}
        <button className="ml-2 underline text-purple-500" onClick={() => navigate('/inventory')}>
          Go back
        </button>
      </div>
    )
  }

  const handleSave   = (updated) => dispatch(updateItem(updated))
  const handleDelete = (id)      => dispatch(deleteItem(id))

  return (
    <InventoryFormPage
      mode="edit"
      initialData={item}
      onSave={handleSave}
      onDelete={handleDelete}
    />
  )
}

export default InventoryEditPage
