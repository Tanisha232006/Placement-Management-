import axios from "axios";
const cloudName="cxdhz4sx";
const preset="placement_management"

class CloudinaryServices {
    async ImgUpload(image) {
        let formData= new FormData()

        formData.append("file",image)
        formData.append("upload_preset",preset)

        try {
           let url=await axios.post(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,formData)

           return url.data.secure_url
           

        } catch (err) {
            console.log(err);

        }
    }

async ResumeUpload(file){

 let formData= new FormData()

        formData.append("file",file)
        formData.append("upload_preset",preset)

        try {
           let url=await axios.post(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,formData)

           return url.data.secure_url
           

        } catch (err) {
            console.log(err);

        }

}

}






export default new CloudinaryServices