import { useDispatch } from 'react-redux'
import { addItem } from '../../store/inventorySlice'
import InventoryFormPage from '../../components/inventory/InventoryFormPage'

const InventoryAddPage = () => {
  const dispatch = useDispatch()

  const handleSave = (item) => {
    dispatch(addItem(item))
  }

  return (
    <InventoryFormPage
      mode="add"
      onSave={handleSave}
    />
  )
}

export default InventoryAddPage
