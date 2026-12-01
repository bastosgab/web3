'use strict'

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('currency_quotes', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      pair: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      bid: {
        type: Sequelize.DECIMAL(15, 6),
        allowNull: false,
      },
      ask: {
        type: Sequelize.DECIMAL(15, 6),
        allowNull: true,
      },
      providerTimestamp: {
        type: Sequelize.BIGINT,
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    })
  },

  async down(queryInterface) {
    await queryInterface.dropTable('currency_quotes')
  },
}