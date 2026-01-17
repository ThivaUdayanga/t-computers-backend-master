import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export default function Autherization(req,res, next){

        const jwtSecret = process.env.JWT_SECRET
        const header = req.header("Authorization")

        if (header != null){
            const token = header.replace("Bearer ", "")

            jwt.verify(token, jwtSecret, 
                (err , decoded)=>{
                    
                    if(decoded == null){
                        res.status(401).json(
                            {
                                massage : "invalid token please login again"
                            }
                        )
                    }else{
                        req.user = decoded
                        next()
                    }
                }
            )
        }else{
            next()
        }
    }
