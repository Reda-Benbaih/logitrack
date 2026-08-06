import React, {createContext,useContext,useState,useEffect, Children} from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({children}) =>{
    const [user,setUser] = useState(null);
    const [token,setToken] = useState(null);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        const storedToken = localStorage.getItem('jwt_token');
        const storedUser = localStorage.getItem('user_data');

        if (storedToken && storedUser){
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    },[]);

    const login = (data) =>{
        const {jwt,user,role} = data;
        const fullUser = {...user,role};
        localStorage.setItem('jwt_token',jwt);
        localStorage.setItem('user_data', JSON.stringify(fullUser));
        
        setToken(jwt);
        setUser(fullUser);
    };

    const logout = () => {
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('user_data');
        setToken(null);
        setUser(null);
    };

    return(
        <AuthContext.Provider value = {{user,token,role:user?.role,login,logout,loading}}>
            {!loading && children}
        </AuthContext.Provider>
    )

}

export const useAuth = () => useContext(AuthContext);