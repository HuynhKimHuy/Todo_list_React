import mongoose from 'mongoose';

export const conectDB = async()=>{
    try {
        await mongoose.connect(
           process.env.MONGODB_CONNECTIONSTRING
         
        )
        console.log("liên kết database thành công");
        
    } catch (error) {
        console.error("không thể kết nối database");  
    }
}

