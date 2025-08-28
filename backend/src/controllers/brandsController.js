import brandsModel from "../models/brands.js"
import { v2 as cloudinary} from "cloudinary";

import {config} from "../config.js";

// 1- Configure cloudinary con nuestra cuenta
cloudinary.config({
    cloud_name: config.cloudinary.cloudinary_name,
    api_key: config.cloudinary.api_key,
    api_secret: config.cloudinary.api_secret
})

// Empty function array 
const brandsController = {};

// SELECT 
brandsController.getAllBrands = async (req,res) => {  
    const brands = await brandsModel.find();
    res.json(brands);
}

// INSERT
brandsController.insertBrands = async (req,res) => {
    const { name, year,slogan } = req.body;
    let imageURL = ""
    let imgPublic = ""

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
        imgPublic = result.public_id
    }
    
    // Save everything in the DB.
    const newProvider = new brandsModel({name, year, slogan, image: imageURL, imagePublicID: imgPublic})
    await newProvider.save();

    res.json({message: "brand saved"})
}

// UPDATE
brandsController.updateBrands = async (req,res) => {
    const { name, year, slogan } = req.body;
    let imageURL = ""
    let imgPublic = ""

    try {
    const brand = await brandsModel.findById(req.params.id);
    if (!brand) return res.status(404).json({ message: "Brand wasn't found" });

    // Si hay nueva imagen, subirla y borrar la anterior
    if (req.file) {
      // Borrar imagen anterior si existe
      if (imgPublic) {
        await cloudinary.uploader.destroy(brand.imgPublic);
      }

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "public",
        allowed_formats: ["jpg", "png", "jpeg"],
      });

      imageURL = result.secure_url;
      imgPublic = result.public_id;
    }

    await brandsModel.findByIdAndUpdate(
      req.params.id, 
      {name, year, slogan, image: imageURL, imagePublicID: imgPublic}, { new: true });
    res.status(200).json({ message: "Brand updated" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating the brand" });
  }
}

// DELETE
brandsController.deleteBrands = async (req,res) => {
   const deletedBrand = await brandsModel.findByIdAndDelete(req.params.id);
  if (!deletedBrand) {
    return res.status(404).json({ message: "brand wasn't found" });
  }
  res.json({ message: "customer deleted" });
};

export default brandsController;