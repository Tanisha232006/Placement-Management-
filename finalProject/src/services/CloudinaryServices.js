import axios from "axios";

const cloudName = "cxdhz4sx";
const preset = "placement_management";

class CloudinaryServices {

    async ImgUpload(image) {
        const formData = new FormData();

        formData.append("file", image);
        formData.append("upload_preset", preset);

        try {
            const response = await axios.post(
                `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                formData
            );

            return response.data.secure_url;

        } catch (err) {
            console.error("Image Upload Error:", err);
            throw err;
        }
    }

    async ResumeUpload(file) {
        if (!file) {
            throw new Error("Please select a resume");
        }

        const formData = new FormData();

        formData.append("file", file);
        formData.append("upload_preset", preset);

        try {
            const response = await axios.post(
                `https://api.cloudinary.com/v1_1/${cloudName}/raw/upload`,
                formData
            );

            console.log("Cloudinary Response:", response.data);
            console.log("Resume URL:", response.data.secure_url);
            console.log("Resource Type:", response.data.resource_type);

            if (!response.data.secure_url) {
                throw new Error("Resume URL not received");
            }

            return response.data.secure_url;

        } catch (err) {
            console.error(
                "Cloudinary Error:",
                err.response?.data || err.message
            );

            throw err;
        }
    }
}

export default new CloudinaryServices();