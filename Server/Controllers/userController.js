import { Webhook } from "svix"
import userModel from "../Models/userModel.js"

//  https://localhost:4000/api/user/Webhooks

const clerkWebhooks = async (req, res) =>{

    try {
        const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET)

        await whook.verify(JSON.stringify(req.body),{
            "svix-id":req.headers["svix-id"],
            "svix-timestamp":req.headers["svix-timestamp"],
            "svix-signature":req.header["svix-signature"]
        })

        const {data , type} = req.body

        switch(type){
            case "user.created":{

                const userData = {
                    clerId: data.id,
                    email: data.email_addresses[0].email_address,
                    firstName: data.first_Name,
                    lastName: data.last_Name,
                    photo: data.image_url

                }


                await userModel.create(userData)
                res.json({})

                break;

            }

             case "user.updated":{
                 const userData = {
                    email: data.email_addresses[0].email_address,
                    firstName: data.first_Name,
                    lastName: data.last_Name,
                    photo: data.image_url

                }

                await userModel.findOneAndUpdate({clerkId:data.id}, userData)

                res.json({})


                break;

            }

             case "user.deleted":{
                break;

            }
                
            
                
            default:
                break;    
        
                
            
        }


        
    } catch (error) {

        console.log(error.message);
        res.json({success:false , message:error.message})
        
        
    }
    

}

export {clerkWebhooks}