let express = require('express');
const { Register, LoginUser } = require('../Controller/UserAuthController');
const { AuthMiddleware } = require('../middleware/AuthMiddleware');

let AuthRoutes = express.Router();

AuthRoutes.post('/register', Register);

AuthRoutes.post('/login', LoginUser);

AuthRoutes.get('/profile', AuthMiddleware, async (req, res) => {

    res.status(200).json({
        success: true,
        user: req.user
    });

});

module.exports = {AuthRoutes};