import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'

import { deleteRequest, selectRequestById, processReceivedRequests, updateRequest } from '../../store/itemRequestSlice'

import ItemRequestFormPage from '../../components/ItemRequest/ItemRequestFormPage'

const ItemRequestEditPage = () => {
    const { id } = useParams()

    const dispatch = useDispatch()
    const navigate = useNavigate()

    useEffect(() => {
      dispatch(processReceivedRequests())
    }, [dispatch])

    const request = useSelector(state => selectRequestById(state, id))

    if (!request) {
        return (
            <div className="flex items-center justify-center min-h-full text-gray-400">
                Request not found
            </div>
        )
    }


    return (
        <ItemRequestFormPage
            mode="edit"
            initialData={request}
            onSave={data => dispatch(updateRequest(data))}
            onDelete = {id => dispatch(deleteRequest(id))}
        />
    )
}

export default ItemRequestEditPage