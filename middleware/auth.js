const jwt = require('jsonwebtoken')
const { auth_secret } = require('../config/base.config')
const { response } = require('../helpers/response.formatter')

module.exports = {
    verifyToken: (req, res, next) => {
        const token = req.header('Authorization')
        if (!token) {
            return res.status(401).json(response(401, "unauthorized"))
        }

        try {
            const dataUser = jwt.verify(token, auth_secret)
            req.user = dataUser
            next()
        } catch (error) {
            return res.status(401).json(response(401, "unauthorized"))
        }
    },

    isAdmin: (req, res, next) => {
        if (req.user && req.user.role === 'admin') {
            next()
        } else {
            return res.status(403).json(response(403, "akses ditolak, hanya untuk admin"))
        }
    }
}