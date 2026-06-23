const validator=require('validator');
function Validate(data){
    const mandatoryField=['firstName','Email','password'];
    const IsAllowed=mandatoryField.every((k)=>Object.keys(data).includes(k));

    if(!IsAllowed)
        throw new Error('Fields Required');

    if(!validator.isEmail(data.Email))
        throw new Error('Invalid Email')

    if(!validator.isStrongPassword(data.password))
        throw new Error('Week password');
}

module.exports=Validate;