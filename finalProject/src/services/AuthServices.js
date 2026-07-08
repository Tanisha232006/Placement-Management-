class AuthServices{


    setData(data, uid){

        localStorage.setItem("uid",uid)
        localStorage.setItem("email",data.email)
        // localStorage.setItem("name",data.name)
        localStorage.setItem("UserType",data.UserType)
       
        localStorage.setItem("isLogin",true)   
        // console.log(localStorage.setItem("isLogin",true) )
         console.log("UID:", localStorage.getItem("uid"));
    console.log("Email:", localStorage.getItem("email"));
    console.log("UserType:", localStorage.getItem("UserType"));
    console.log("isLogin:", localStorage.getItem("isLogin"));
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