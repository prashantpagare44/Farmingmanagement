import jwt from 'jsonwebtoken';

const authmiddleware = (req,res,next)=>{
    try{
        console.log(req.headers.authorization);
        const token = req.headers.authorization.split(' ')[1];
        const authHeader = req.headers.authorization;

         if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Authentication failed! Missing token or invalid format.' });
        }
        
        if(!token)
        {
            return res.status(401).json({message:'Authentication faild no token'});

        }
        const decodedToken = jwt.verify(token,process.env.JWT_SECRET);
        req.user = { id: decodedToken.id };
        next();

    }
    catch(error)
    {
        res.status(401).json({message:'Authentication faild invalid'});

    }
}
export default authmiddleware;