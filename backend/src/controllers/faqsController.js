import faqsModel from "../models/faqs.js";

const faqsController = {};

//SELECT
faqsController.getAllFaqs = async (req, res) => {
  try {
    const faqs = await faqsModel.find();
    res.status(200).json(faqs);
  } catch {
    console.error();
    return res.status(500).json("Internal server error");
  }
};

//INSERT
faqsController.insertFaqs = async (req, res) => {
  
  const { question, answer, level, isActive } = req.body;

  try {
    //Validaciones

    //Si hay campos vacios
    if (!question || !answer || !level || isActive===undefined) {
      return res.status(400).json({ message: "Please write" });
    }

    if (level < 1 || level > 10) {
      return res
        .status(400)
        .json({ message: "Please insert an available level, within 1-10" });
    }

    if(question.length < 4 || answer.length < 4){r
        return res
        .status(400)
        .json({message: "Too short"})
    }

    //Guardamos todo en la base de datos
    const newFaqs = new faqsModel({question, answer, level, isActive})
    await newFaqs.save();

    res.status(200).json({message:"Faq saved successfully!"})

  } catch {
    console.error();
    return res.json(500).json("internal server error");
  }
};

faqsController.updateFaqs = async(req,res) => {

  const {question, answer, level, isActive} = req.body;

  try {
    //Validaciones

    if (level < 1 || level > 10) {
      return res
        .status(400)
        .json({ message: "Please insert an available level, within 1-10" });
    }
     if(question.length < 4 || answer.length < 4){r
        return res
        .status(400)
        .json({message: "Too short"})
    }
   
    const faqsUpdated = await faqsModel.findByIdAndUpdate(
      req.params.id,
      {question, answer, level, isActive},
      {new: true}
    )

    if(!faqsUpdated)
    {
      return res.status(400).json({message:"Faq not found!"})
    }

    return res.status(200).json({message:"Faqs updated!"})

  } catch {
    console.error();
    return res.status(500).json("internal server error");
  }
}
faqsController.deleteFaqs = async(req,res) => {
try {
  const deleteFaqs = await faqsModel.findByIdAndDelete(req.params.id);

  if(!deleteFaqs)
  {
    return res.status(400).json({message:"faq not found!"})
  }

  res.status (200).json({message:"faq deleted!"})
} 
catch {
  console.error();
    return res.json(500).json("internal server error");
}
};

export default faqsController;
