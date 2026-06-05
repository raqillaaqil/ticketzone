'use strict';
 
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('tickets', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },
            concert_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'concerts',  // foreign key ke tabel concerts
                    key: 'id',
                },
                onDelete: 'CASCADE',    // kalau konser dihapus, tiketnya ikut terhapus
            },
            category: {
                type: Sequelize.ENUM('Standing', 'VIP', 'Tribune'),
                allowNull: false,
            },
            price: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            quota: {
                type: Sequelize.INTEGER,
                allowNull: false,
                defaultValue: 0,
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
        await queryInterface.dropTable('tickets');
    },
};
 