const bcrypt = require('bcrypt');
const { UserModel } = require('../Model/UserAuth');
const saltRounds = 10;
var jwt = require('jsonwebtoken');

let Register = async (req, res) => {

    try {
        let { UserName, UserEmail, UserPassword, UserPhone } = req.body;

        const salt = bcrypt.genSaltSync(saltRounds);

        const hash = bcrypt.hashSync(UserPassword, salt);

        const InsertData = { UserName, UserEmail, UserPassword, UserPhone };

        InsertData.UserPassword = hash;

        let Data = await UserModel.create(InsertData);

        if (!Data) {
            return res.status(404).json({
                _status: false,
                _massage: "User Not Register"
            })
        }

        res.status(201).json({
            _status: true,
            _massage: "User Register",
            _data: Data
        })
    }

    catch (error) {
        console.log(error)
        res.status(500).json({
            _data: error
        })
    }

}


let LoginUser = async (req, res) => {
    try {

        let { UserEmail, UserPassword } = req.body;

        let CheckEmail = await UserModel.findOne({ UserEmail });

        if (!CheckEmail) {
            return res.status(404).json({
                _status: 0,
                _massage: "Email Already Exists"
            })
        }

        if (!bcrypt.compareSync(UserPassword, CheckEmail.UserPassword)) {
            return res.status(404).json({
                _status: 0,
                _massage: "Password is Wrong"
            })
        }


        const token = jwt.sign(
            {
                CheckEmail
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }
        )

        res.status(200).json({
            success: true,
            message: "Login Successfully",
            token
        });

    }
    catch (error) {
        console.log(error)
    }
}

module.exports = { Register, LoginUser }