const { DataTypes, Model } = require('sequelize')
const { sequelize } = require('../instances/mysql')

class CurrencyQuote extends Model { }

CurrencyQuote.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        pair: {
            type: DataTypes.STRING(20),
            allowNull: false,
        },
        bid: {
            type: DataTypes.DECIMAL(15, 6),
            allowNull: false,
        },
        ask: {
            type: DataTypes.DECIMAL(15, 6),
            allowNull: true,
        },
        providerTimestamp: {
            type: DataTypes.BIGINT,
            allowNull: true,
        },
    },
    {
        sequelize,
        modelName: 'CurrencyQuote',
        tableName: 'currency_quotes',
        timestamps: true,
    }
)

module.exports = CurrencyQuote