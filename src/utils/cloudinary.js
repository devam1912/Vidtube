import {v2 as cloudinary} from 'cloudinary';
import { response } from 'express';
import fs from "fs"
import dotenv from "dotenv";


dotenv.config();
//configure cloudinary
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY , 
  api_secret: process.env.CLOUDINARY_API_SECRET
});
const uploadOnCloudinary = async (filePath) => {
    try {
        if (!filePath) return null;

        const response = await cloudinary.uploader.upload(filePath, {
            resource_type: "auto"
        });

        console.log("File uploaded on Cloudinary. File src: " + response.url);

        // Delete the local file after upload
        fs.unlinkSync(filePath);

        return response;
    } catch (error) {
        console.log("Error on Cloudinary:", error);

        if (filePath && fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        return null;
    }
}


const deleteFromCloudinary = async (publicId) => {
    try {
      const result =    await   cloudinary.uploader.destroy(publicId)
      console.log("Deleted from cloudinary. Public Id, ", publicId)
    } catch (error) {
        console.log("Error deleting from cloudinary", error)
        return null
    }
}
export {uploadOnCloudinary, deleteFromCloudinary}