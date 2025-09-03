import mongoose  from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema({
    username: {
        type : String,
        require: true,
        unique : true
    },
    password : {
        type : String,
        require : true
    },
});

UserSchema.pre('save' , async function(next) {
    if (this.isModified('password')) {
        const salt=await bcrypt.genSalt(10);
        this.password=await bcrypt.hash(this.password,salt);
    }
    next();
});

export default UserSchema;