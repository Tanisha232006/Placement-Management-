class AuthServices{


    setData(data, uid){

        localStorage.setItem("uid",uid)
        localStorage.setItem("email",data.email)
        // localStorage.setItem("name",data.name)
        localStorage.setItem("userType",data.UserType)
        localStorage.setItem("isLogin",true)   
    }

    getEmail(){
        return localStorage.getItem("email")
    }
    
    getUserType(){
        return localStorage.getItem("UserType")
    }

    getIsLogin(){
        return localStorage.getItem("isLogin")
    }


    clear(){
        localStorage.clear()
    }
}

export default new AuthServices