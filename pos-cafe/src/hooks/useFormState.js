import {useState} from 'react'

export const useFormState = initialValues =>{
    const [form , setForm] = useState(initialValues)
    const [errors,setErrors] = useState({})

    const updateField = (key , value) =>{
        setForm(prev => ({
            ...prev,
            [key] : value,
        }))

        if(errors[key]){
            setErrors(prev =>({
                ...prev,
                [key] : '',
            }))
        }
    }
     return {
            form,
            setForm,
            errors,
            setErrors,
            updateField
        }
}