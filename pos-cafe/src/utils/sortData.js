export const sortData = (data , sortCol , sortDir) =>{
    if(!sortCol) return data

    return[...data].sort((a,b) =>{
        const va = a[sortCol]
        const vb = b[sortCol]

        if(typeof va ==='number' && typeof vb ==='number'){
            return sortDir ==='asc' 
            ? va - vb
            : vb - va
        }

        return sortDir ==='asc'
        ?String(va).localeCompare(String(vb))
        :String(vb).localeCompare(String(va))
    })
}