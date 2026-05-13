import {QueryInterface, DataTypes} from 'sequelize';

const up = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.createTable(
      'events',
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
          comment: 'Event name'
        },
        event_date: {
          type: DataTypes.DATE,
          allowNull: false,
          comment: 'Event date and time'
        },
        location: {
          type: DataTypes.STRING(500),
          allowNull: true,
          comment: 'Event location'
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

    await queryInterface.addConstraint('events', {
      fields: ['wedding_id'],
      type: 'foreign key',
      name: 'events_wedding_id_fkey',
      references: {
        table: 'weddings',
        field: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addIndex('events', ['wedding_id'], {
      name: 'events_wedding_id_idx',
      transaction
    });

    await queryInterface.addIndex('events', ['event_date'], {
      name: 'events_event_date_idx',
      transaction
    });
  });
};

const down = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.dropTable('events', {transaction});
  });
};

export {up, down};
