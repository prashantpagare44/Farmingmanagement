import mongoose from 'mongoose';

const RemedySchema = new mongoose.Schema({
    
    name: { type: String, required: true, trim: true }, 
   
    targets: [{ type: String, required: true }], 
    
    preparation: { type: String }, 
    
    usage: { type: String } 
});

const OrganicRemedy = mongoose.model('OrganicRemedy', RemedySchema);
export default OrganicRemedy;