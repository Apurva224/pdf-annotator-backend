const express=require('express'); const router=express.Router(); const Highlight=require('../models/Highlight');
router.post('/', async (req,res)=>{ try{ const h=new Highlight(req.body); await h.save(); res.json(h);}catch(err){res.status(500).json({error:err.message});}});
router.get('/:pdfUuid/:userId', async (req,res)=>{ try{ const list=await Highlight.find({ pdfUuid: req.params.pdfUuid, userId: req.params.userId }); res.json(list);}catch(err){res.status(500).json({error:err.message});}});
router.delete('/:id', async (req,res)=>{ try{ await Highlight.findByIdAndDelete(req.params.id); res.json({success:true});}catch(err){res.status(500).json({error:err.message});}});
module.exports=router;
