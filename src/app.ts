import express, { Application, Request, Response } from "express";
import cors from "cors"
import config from "./config";
import { userRoutes } from "./modules/user/user.route";
const app : Application = express()

app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(cors({
   origin : config.app_url,
   credentials : true, // because of token and cokkie rretated stuff
}))


app.get("/", async (req : Request, res: Response) => {
   // const user = await prisma.user.findMany()
   // console.log(user) // test 

   res.send("hello, world!");
 })

app.use("/api/users", userRoutes)

export default app;