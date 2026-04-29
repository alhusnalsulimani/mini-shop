import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

function ProductedRoute({Children,allowedRoles}) {
    const {role} = useSelector(state => state.auth)

    //user not logged in
    if(!role)
        return <Navigate to='/' />

    // logged in but wrong role
    if(allowedRoles && allowedRoles !== role)
        return <Navigate to='/' />

    return Children
}

export default ProductedRoute
