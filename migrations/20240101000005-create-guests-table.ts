import {QueryInterface, DataTypes, Op} from 'sequelize';

const up = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.createTable(
      'guests',
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: DataTypes.UUIDV4,
          comment: 'Primary key - UUID'
        },
        wedding_id: {
          type: DataTypes.UUID,
          allowNull: false,
          comment: 'Foreign key to weddings table'
        },
        name: {
          type: DataTypes.STRING(255),
          allowNull: false,
          comment: 'Guest full name'
        },
        phone: {
          type: DataTypes.STRING(20),
          allowNull: true,
          comment: 'Guest phone number (Indian format)'
        },
        email: {
          type: DataTypes.STRING(255),
          allowNull: true,
          comment: 'Guest email address'
        },
        group_name: {
          type: DataTypes.STRING(100),
          allowNull: true,
          comment: 'Guest group/family name'
        },
        guest_count: {
          type: DataTypes.INTEGER,
          allowNull: false,
          defaultValue: 1,
          comment: 'Number of guests (including +1s)'
        },
        remarks: {
          type: DataTypes.TEXT,
          allowNull: true,
          comment: 'Additional notes about the guest'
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

    await queryInterface.addConstraint('guests', {
      fields: ['wedding_id'],
      type: 'foreign key',
      name: 'guests_wedding_id_fkey',
      references: {
        table: 'weddings',
        field: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addIndex('guests', ['wedding_id'], {
      name: 'guests_wedding_id_idx',
      transaction
    });

    await queryInterface.addIndex('guests', ['email'], {
      name: 'guests_email_wedding_idx',
      unique: true,
      where: {deleted_at: null, email: {[Op.ne]: null}},
      transaction
    });
  });
};

const down = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.dropTable('guests', {transaction});
  });
};

export {up, down};
