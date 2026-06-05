'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Ticket extends Model {
        static associate(models) {
            Ticket.belongsTo(models.Concert, {
                foreignKey: 'concert_id'
            });
            Ticket.hasMany(models.Transaction, {
                foreignKey: 'ticket_id'
            });
        }
    }
    Ticket.init({
        concert_id: DataTypes.INTEGER,
        category: DataTypes.STRING,
        price: DataTypes.INTEGER,
        quota: DataTypes.INTEGER
    }, {
        sequelize,
        modelName: 'Ticket',
        timestamps: false
    });
    return Ticket;
};