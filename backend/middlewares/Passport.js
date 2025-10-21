import passport from 'passport';
import GoogleStrategy from 'passport-google-oauth20'
import  User from '../models/User.js';
import Auth from '../models/Auth.js';

passport.serializeUser((user,done)=>{
    done(null,user.id);
});

passport.deserializeUser(async (id,done)=>{
    const user = await User.findById(id);
    done(null,user);
})
passport.use(
    new GoogleStrategy({
        clientID : process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL:'/api/auth/google/callback'
    },
async(accessToken,refreshToken,Profile,done)=>{
    const existingAuth = await Auth.findOne({ googleId: Profile.id,});
    if(existingAuth)
    {
        const user = await User.findById(existingAuth.userId);
        return done(null,user);
    }
    else{
        const newUser = await new  User(
            {
                email:Profile.emails[0].value,
                fullName:Profile.displayName,
                
                profilePicture:Profile.photos[0].value 

        })
        const savedUser = await newUser.save();
        const newAuth =  new Auth({
            userId : newUser._id,
            authProvider : 'google',
            googleId:Profile.id,
        })
        await newAuth.save();
        done(null,savedUser);
    }
}

)
);