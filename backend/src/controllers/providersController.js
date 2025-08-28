import providerModel from "../models/providers.js"
import { v2 as cloudinary} from "cloudinary";

import {config} from "../config.js";

// 1- Configure cloudinary con nuestra cuenta
cloudinary.config({
    cloud_name: config.cloudinary.cloudinary_name,
    api_key: config.cloudinary.api_key,
    api_secret: config.cloudinary.api_secret
})

// Empty function array 
const providersController = {};

// SELECT 
providersController.getAllProviders = async (req,res) => {  
    const providers = await providerModel.find();
    res.json(providers);
}

// INSERT
providersController.insertProviders = async (req,res) => {
    const { name, telephone } = req.body;
    let imageURL = ""

    // Upload the images to cloudinary
    if(req.file)
    {
        const result = await cloudinary.uploader.upload(
            req.file.path,
            { 
                folder: "public",
                allowed_formats: ["png", "jpg", "jpeg"]
            }
        )

        // Save the URL where the Image was uploaded to.
        imageURL = result.secure_url
    }
    
    // Save everything in the DB.
    const newProvider = new providerModel({name, telephone, image: imageURL})
    await newProvider.save();

    res.json({message: "Providers saved succesfully!"})
}

export default providersController;