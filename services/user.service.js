const userModel = require('../Models/User.model')

exports.storeService = async ({ nom, prenom, sexe, age }) => {
    const resolt = await userModel.store({ nom, prenom, sexe, age });
    return {'messge':"created with success",'new user':resolt}
};