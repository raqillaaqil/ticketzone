'use strict';
 
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('transactions', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },
            user_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'users',     // foreign key ke tabel users
                    key: 'id',
                },
            },
            ticket_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'tickets',   // foreign key ke tabel tickets
                    key: 'id',
                },
            },
            quantity: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            total_price: {
                type: Sequelize.BIGINT,
                allowNull: false,
            },
            payment_method: {
                type: Sequelize.ENUM(
                    'Transfer Bank',
                    'GoPay',
                    'OVO',
                    'DANA',
                    'BCA Virtual Account',
                    'Mandiri Virtual Account'
                ),
                allowNull: false,
            },
            status: {
                type: Sequelize.ENUM('pending', 'success', 'failed'),
                defaultValue: 'success',
            },
            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.fn('NOW'),
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.fn('NOW'),
            },
        });
    },
 
    async down(queryInterface) {
        await queryInterface.dropTable('transactions');
    },
};