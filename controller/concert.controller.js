const Validator = require("fastest-validator");
const v = new Validator();
const { response } = require('../helpers/response.formatter');
const { Concert, Ticket } = require('../models');
const { Op } = require("sequelize");
const path = require('path');
const fs = require('fs');

module.exports = {
    createConcert: async (req, res) => {
        try {
            const { title, description, date, location } = req.body;
            const schema = {
                title: { type: "string", min: 3 },
                description: { type: "string" },
                date: { type: "string" },
                location: { type: "string" }
            }
            const data = {
                title: title,
                description: description,
                date: date,
                location: location
            }
            const validate = v.validate(data, schema);
            if (validate.length > 0) {
                return res.status(400).json(response(400, "validation error", validate));
            }
            const createData = await Concert.create({
                title: data.title,
                description: data.description,
                date: data.date,
                location: data.location,
                banner: req.files?.banner ? req.files.banner[0].filename : null,
                venue_map: req.files?.venue_map ? req.files.venue_map[0].filename : null
            });
            return res.status(201).json(response(201, "created", createData));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    },

    getConcerts: async (req, res) => {
        try {
            const { search, location } = req.query;
            const concerts = await Concert.findAll({
                where: search ? {
                    title: { [Op.like]: `%${search}%` }
                } : {},
                order: [['date', 'ASC']]
            });
            return res.status(200).json(response(200, "success", concerts));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    },

    detailConcert: async (req, res) => {
        try {
            const { id } = req.params;
            const concert = await Concert.findByPk(id);
            if (!concert) {
                return res.status(404).json(response(404, "concert not found"));
            }
            const tickets = await Ticket.findAll({ where: { concert_id: id } });
            const formatOutput = {
                concert: concert,
                tickets: tickets
            }
            return res.status(200).json(response(200, "success", formatOutput));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    },

    updateConcert: async (req, res) => {
        try {
            const { id } = req.params;
            const { title, description, date, location } = req.body;
            const schema = {
                title: { type: "string", min: 3 },
                description: { type: "string" },
                date: { type: "string" },
                location: { type: "string" }
            }
            const data = {
                title: title,
                description: description,
                date: date,
                location: location
            }
            const validate = v.validate(data, schema);
            if (validate.length > 0) {
                return res.status(400).json(response(400, "validation error", validate));
            }
            const concertBefore = await Concert.findByPk(id);
            if (!concertBefore) {
                return res.status(404).json(response(404, "concert not found"));
            }
            const updateData = {
                title: data.title,
                description: data.description,
                date: data.date,
                location: data.location,
                banner: req.files?.banner ? req.files.banner[0].filename : concertBefore.getDataValue('banner'),
                venue_map: req.files?.venue_map ? req.files.venue_map[0].filename : concertBefore.getDataValue('venue_map')
            }
            await Concert.update(updateData, { where: { id: id } });
            const updatedConcert = await Concert.findByPk(id);
            return res.status(200).json(response(200, "updated", updatedConcert));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    },

    deleteConcert: async (req, res) => {
        try {
            const { id } = req.params;
            const concertBefore = await Concert.findByPk(id);
            if (!concertBefore) {
                return res.status(404).json(response(404, "concert not found"));
            }
            await Ticket.destroy({ where: { concert_id: id } });
            await Concert.destroy({ where: { id: id } });
            return res.status(200).json(response(200, "deleted"));
        } catch (error) {
            return res.status(500).json(response(500, "server error", error.message));
        }
    }
}