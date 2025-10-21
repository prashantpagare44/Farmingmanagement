import mongoose from 'mongoose'

const MandiSchema = new mongoose.Schema({
    name:{ type:String , required: true , trim: true},
    code:{type:String  
        // unique:true
    },
    location: {
        type: { 
            type: String,
            enum: ['Point'],
            default: 'Point',
        },
        coordinates: { 
            type: [Number],
            required: true,
            index: '2dsphere'
        },
    },
    city: { type: String },
    state: { type: String }

})
// MandiSchema.index({ location: '2dsphere' });
export default mongoose.model('Mandi', MandiSchema);

