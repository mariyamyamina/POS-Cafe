import { useDispatch } from 'react-redux'
import {addRequest} from '../../store/itemRequestSlice'
import ItemRequestFormPage from '../../components/ItemRequest/ItemRequestFormPage'

const ItemRequestAddPage = () =>{
    const dispatch = useDispatch()

    const handleSave = request =>{
        dispatch(addRequest(request))
    }
    return(
        <ItemRequestFormPage
          mode = "add"
          onSave = {handleSave}
        />
    )
}

export default ItemRequestAddPage