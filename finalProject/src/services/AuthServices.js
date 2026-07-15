class AuthServices{


    setData(data, uid){

         localStorage.setItem("FullName",data.FullName)
         localStorage.setItem("CompanyName",data.CompanyName)

        localStorage.setItem("uid",uid)
        localStorage.setItem("email",data.email)
        // localStorage.setItem("name",data.name)
        localStorage.setItem("UserType",data.UserType)
       
        localStorage.setItem("isLogin",true)   
        // console.log(localStorage.setItem("isLogin",true) )
        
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
    getName(){
         return localStorage.getItem("FullName")
    }


    clear(){

        localStorage.clear()
    }
}

export default new AuthServices