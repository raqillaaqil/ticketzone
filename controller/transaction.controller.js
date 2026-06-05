const Validator = require("fastest-validator");
const v = new Validator();
const { response } = require('../helpers/response.formatter');
const { Transaction, Ticket, User, Concert } = require('../models');
const { Op } = require("sequelize");

module.exports = {
    createTransaction: async (req, res) => {
        try {
            const { ticket_id, quantity, payment_method, total_price } = req.body;
            const schema = {
                ticket_id: { type: "number", positive: true, integer: true },
                quantity: { type: "number", positive: true, integer: true },
                payment_method: { type: "string" },
                total_price: { type: "number", positive: true, integer: true }
            }
            const data = {
                ticket_id: Number(ticket_id),
                quantity: Number(quantity),
                payment_method: payment_method,
                total_price: Number(total_price)
            }
            const validate = v.validate(data, schema);
            if (validate.length > 0) {
                return res.status(400).json(response(400, "validation error", validate));
            }
            const ticket = await Ticket.findByPk(data.ticket_id);
            if (!ticket) {
                return res.status(400).json(response(400, "validation error", "ticket_id not found"));
            }
            if (ticket.quota < data.quantity) {
                return res.status(400).json(response(400, "validation error", "tiket sudah habis atau stok tidak cukup"));
            }
            // kurangi quota tiket
            await Ticket.update({
                quota: ticket.quota - data.quantity
            }, { where: { id: data.ticket_id } });

            const createData = await Transaction.create({
                user_id: req.user.userId,
                ticket_id: data.ticket_id,
                quantity: data.quantity,
                total_price: data.total_price,
                payment_method: data.payment_method,
                status: 'success'
            });
            return res.status(201).json(response(201, "created", createData));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    },

    getMyTransactions: async (req, res) => {
        try {
            const limit = Number(req.query.limit) || 10;
            const page = Number(req.query.page) || 1;
            const offset = (page - 1) * limit;

            const { count, rows } = await Transaction.findAndCountAll({
                where: { user_id: req.user.userId },
                offset: offset,
                limit: limit,
                include: [{
                    model: Ticket,
                    include: [Concert]
                }]
            });
            const formatOutput = {
                data: rows,
                limit: limit,
                currentPage: page,
                totalPage: Math.round(count / limit),
                total: count
            }
            return res.status(200).json(response(200, "success", formatOutput));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    },

    getAllTransactions: async (req, res) => {
        try {
            const limit = Number(req.query.limit) || 10;
            const page = Number(req.query.page) || 1;
            const offset = (page - 1) * limit;

            const { count, rows } = await Transaction.findAndCountAll({
                offset: offset,
                limit: limit,
                include: [User, {
                    model: Ticket,
                    include: [Concert]
                }]
            });
            const formatOutput = {
                data: rows,
                limit: limit,
                currentPage: page,
                totalPage: Math.round(count / limit),
                total: count
            }
            return res.status(200).json(response(200, "success", formatOutput));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    }
}