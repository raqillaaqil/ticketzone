const Validator = require("fastest-validator");
const v = new Validator();
const { response } = require('../helpers/response.formatter');
const { Ticket, Concert } = require('../models');

module.exports = {
    createTicket: async (req, res) => {
        try {
            const { concert_id, category, price, quota } = req.body;
            const schema = {
                concert_id: { type: "number", positive: true, integer: true },
                category: { type: "string" },
                price: { type: "number", positive: true, integer: true },
                quota: { type: "number", positive: true, integer: true }
            }
            const data = {
                concert_id: Number(concert_id),
                category: category,
                price: Number(price),
                quota: Number(quota)
            }
            const validate = v.validate(data, schema);
            if (validate.length > 0) {
                return res.status(400).json(response(400, "validation error", validate));
            }
            const concert = await Concert.findByPk(data.concert_id);
            if (!concert) {
                return res.status(400).json(response(400, "validation error", "concert_id not found"));
            }
            const createData = await Ticket.create(data);
            return res.status(201).json(response(201, "created", createData));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    },

    updateTicket: async (req, res) => {
        try {
            const { id } = req.params;
            const { category, price, quota } = req.body;
            const schema = {
                category: { type: "string" },
                price: { type: "number", positive: true, integer: true },
                quota: { type: "number", positive: true, integer: true }
            }
            const data = {
                category: category,
                price: Number(price),
                quota: Number(quota)
            }
            const validate = v.validate(data, schema);
            if (validate.length > 0) {
                return res.status(400).json(response(400, "validation error", validate));
            }
            await Ticket.update(data, { where: { id: id } });
            const updatedTicket = await Ticket.findByPk(id);
            return res.status(200).json(response(200, "updated", updatedTicket));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    },

    deleteTicket: async (req, res) => {
        try {
            const { id } = req.params;
            await Ticket.destroy({ where: { id: id } });
            return res.status(200).json(response(200, "deleted"));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    }
}