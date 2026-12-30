const router = require('express').Router();
const Parking = require('../models/Parking');
const { protect, allowRoles } = require('../middleware/authMiddleware');
const allowed = ['title','address','city','description','pricePerHour','parkingType','vehicleType','availableDays','availableFrom','availableTo','image','isActive'];
function clean(body) { return Object.fromEntries(Object.entries(body).filter(([k]) => allowed.includes(k))); }
function validate(data) {
  if (!(data.title && data.address && data.city && data.description && Number(data.pricePerHour) > 0 && ['covered','open'].includes(data.parkingType) && data.vehicleType && data.availableFrom && data.availableTo)) return false;
  const toMinutes = value => { const [hours, minutes] = String(value).split(':').map(Number); return hours * 60 + minutes; };
  return Number.isFinite(toMinutes(data.availableFrom)) && Number.isFinite(toMinutes(data.availableTo)) && toMinutes(data.availableTo) > toMinutes(data.availableFrom);
}
router.get('/', async (req, res, next) => { try {
  const { location, minPrice, maxPrice, type, sort = 'newest', active } = req.query; const q = {};
  if (active !== 'false') q.isActive = true;
  if (location) q.$or = [{ city: { $regex: location, $options: 'i' } }, { address: { $regex: location, $options: 'i' } }, { title: { $regex: location, $options: 'i' } }];
  if (type && ['covered','open'].includes(type)) q.parkingType = type;
  if (minPrice || maxPrice) q.pricePerHour = { ...(minPrice ? { $gte: Number(minPrice) } : {}), ...(maxPrice ? { $lte: Number(maxPrice) } : {}) };
  const order = sort === 'price-asc' ? { pricePerHour: 1 } : sort === 'price-desc' ? { pricePerHour: -1 } : { createdAt: -1 };
  res.json({ parking: await Parking.find(q).populate('ownerId','name phone').sort(order) });
} catch (err) { next(err); } });
router.get('/mine', protect, allowRoles('owner'), async (req,res,next) => { try { res.json({ parking: await Parking.find({ ownerId: req.user.id }).sort({createdAt:-1}) }); } catch(e){next(e)} });
router.get('/:id', async (req,res,next) => { try { const parking=await Parking.findById(req.params.id).populate('ownerId','name phone email'); if(!parking) return res.status(404).json({message:'Parking space not found.'}); res.json({parking}); } catch(e){next(e)} });
router.post('/', protect, allowRoles('owner'), async(req,res,next)=>{try{const data=clean(req.body); if(!validate(data)) return res.status(400).json({message:'Please complete all required parking fields.'}); const parking=await Parking.create({...data,ownerId:req.user.id});res.status(201).json({message:'Parking space listed.',parking});}catch(e){next(e)}});
router.put('/:id', protect, allowRoles('owner'), async(req,res,next)=>{try{const parking=await Parking.findOne({_id:req.params.id,ownerId:req.user.id});if(!parking)return res.status(404).json({message:'Listing not found.'});Object.assign(parking,clean(req.body));if(!validate(parking))return res.status(400).json({message:'Please complete all required parking fields.'});await parking.save();res.json({message:'Listing updated.',parking});}catch(e){next(e)}});
router.delete('/:id', protect, allowRoles('owner'), async(req,res,next)=>{try{const deleted=await Parking.findOneAndDelete({_id:req.params.id,ownerId:req.user.id});if(!deleted)return res.status(404).json({message:'Listing not found.'});res.json({message:'Listing deleted.'});}catch(e){next(e)}});
module.exports=router;
