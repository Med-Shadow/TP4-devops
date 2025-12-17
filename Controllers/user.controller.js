const userService = require('../services/user.service');


exports.store = async (req, res) => {
    const result = await userService.storeService(req.body);
    console.log(result)
    res.status(201).json(result);
    
}