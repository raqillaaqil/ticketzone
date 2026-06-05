const Validator = require("fastest-validator");
const v = new Validator();
const { response } = require('../helpers/response.formatter')
const { User } = require('../models')
const passwordHash = require('password-hash')
const jwt = require('jsonwebtoken')
const { auth_secret } = require('../config/base.config')

module.exports = {
    loginAuth: async (req, res) => {
        try {
            const { email, password } = req.body;
            const schema = {
                email: { type: "email" },
                password: { type: "string" }
            }
            const data = {
                email: email,
                password: password
            }
            const validate = v.validate(data, schema);
            if (validate.length > 0) {
                return res.status(400).json(response(400, "validate error", validate))
            }
            const user = await User.findOne({ where: { email: email } });
            if (!user) {
                return res.status(400).json(response(400, "validasi error", "email not found"))
            }
            const passwordCheck = passwordHash.verify(password, user.password);
            if (!passwordCheck) {
                return res.status(400).json(response(400, "validasi error", "password incorrect"))
            }
            const token = jwt.sign(
                { userId: user.id, email: user.email, name: user.name, role: user.role },
                auth_secret,
                { expiresIn: '24h' }
            );
            const formatOutput = {
                data: user,
                token: token
            }
            return res.status(200).json(response(200, "success", formatOutput))
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message))
        }
    },

    registerAuth: async (req, res) => {
        try {
            const { name, email, password } = req.body;
            const schema = {
                name: { type: "string", min: 3 },
                email: { type: "email" },
                password: { type: "string", min: 6 }
            }
            const data = {
                name: name,
                email: email,
                password: password
            }
            const validate = v.validate(data, schema);
            if (validate.length > 0) {
                return res.status(400).json(response(400, "validate error", validate))
            }
            const existingUser = await User.findOne({ where: { email: email } });
            if (existingUser) {
                return res.status(400).json(response(400, "validasi error", "email sudah terdaftar"))
            }
            const hashedPassword = passwordHash.generate(password);
            const createData = await User.create({
                name: name,
                email: email,
                password: hashedPassword,
                role: 'user'
            });
            return res.status(201).json(response(201, "registrasi berhasil"))
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message))
        }
    }
}