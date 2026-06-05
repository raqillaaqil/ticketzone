'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Concert extends Model {
        static associate(models) {
            Concert.hasMany(models.Ticket, {
                foreignKey: 'concert_id'
            });
        }
    }
    Concert.init({
        title: DataTypes.STRING,
        description: DataTypes.TEXT,
        date: DataTypes.DATE,
        location: DataTypes.STRING,
        banner: {
            type: DataTypes.STRING,
            get() {
                const imageName = this.getDataValue('banner');
                if (!imageName) return null;
                return `http://localhost:5000/uploads/${imageName}`;
            }
        },
        venue_map: {
            type: DataTypes.STRING,
            get() {
                const imageName = this.getDataValue('venue_map');
                if (!imageName) return null;
                return `http://localhost:5000/uploads/${imageName}`;
            }
        }
    }, {
        sequelize,
        modelName: 'Concert',
        timestamps: false  // ← tambahkan ini
    });
    return Concert;
};