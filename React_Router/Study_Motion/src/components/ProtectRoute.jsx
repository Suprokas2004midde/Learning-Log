import React from 'react'
import { Navigate } from 'react-router';

const ProtectRoute = ({islogged,children}) => {
    if(islogged){
        return children;
    }
    else{
        return <Navigate to="/Login"/>
    }
}

export default ProtectRoute
