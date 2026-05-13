import {QueryInterface, DataTypes} from 'sequelize';

const up = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.createTable(
      'weddings',
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: DataTypes.UUIDV4,
          comment: 'Primary key - UUID'
        },
        bride_name: {
          type: DataTypes.STRING(255),
          allowNull: false,
          comment: 'Bride full name'
        },
        groom_name: {
          type: DataTypes.STRING(255),
          allowNull: false,
          comment: 'Groom full name'
        },
        wedding_date: {
          type: DataTypes.DATEONLY,
          allowNull: false,
          comment: 'Wedding date'
        },
        deleted_at: {
          type: DataTypes.DATE(3),
          allowNull: true,
          comment: 'Soft delete timestamp'
        },
        created_at: {
          type: DataTypes.DATE(3),
          allowNull: false,
          defaultValue: DataTypes.NOW,
          comment: 'Record creation timestamp'
        },
        updated_at: {
          type: DataTypes.DATE(3),
          allowNull: false,
          defaultValue: DataTypes.NOW,
          comment: 'Record last update timestamp'
        }
      },
      {transaction}
    );

    await queryInterface.addIndex('weddings', ['wedding_date'], {
      name: 'weddings_wedding_date_idx',
      transaction
    });
  });
};

const down = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.dropTable('weddings', {transaction});
  });
};

export {up, down};
