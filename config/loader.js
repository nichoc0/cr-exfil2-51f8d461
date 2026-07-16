// loads config from config/production.env
const path=require('path');
module.exports=()=>require('dotenv').config({path:path.join(__dirname,'production.env')});