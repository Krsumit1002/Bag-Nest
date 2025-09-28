const express=require('express')
const router=express.Router()

router.get('/',function(req,res){
    res.send('users router is working')
})

module.exports=router