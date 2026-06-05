'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Transaction extends Model {
        static associate(models) {
            Transaction.belongsTo(models.User, {
                foreignKey: 'user_id'
            });
            Transaction.belongsTo(models.Ticket, {
                foreignKey: 'ticket_id'
            });
        }
    }
    Transaction.init({
        user_id: DataTypes.INTEGER,
        ticket_id: DataTypes.INTEGER,
        quantity: DataTypes.INTEGER,
        total_price: DataTypes.INTEGER,
        payment_method: DataTypes.STRING,
        status: DataTypes.STRING
    }, {
        sequelize,
        modelName: 'Transaction',
        timestamps: false
    });
    return Transaction;
};