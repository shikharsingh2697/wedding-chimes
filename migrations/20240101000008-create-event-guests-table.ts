import {QueryInterface, DataTypes} from 'sequelize';

const up = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.createTable(
      'event_guests',
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: DataTypes.UUIDV4,
          comment: 'Primary key - UUID'
        },
        guest_id: {
          type: DataTypes.UUID,
          allowNull: false,
          comment: 'Foreign key to guests table'
        },
        event_id: {
          type: DataTypes.UUID,
          allowNull: false,
          comment: 'Foreign key to events table'
        },
        rsvp_status: {
          type: DataTypes.ENUM('PENDING', 'CONFIRMED', 'DECLINED', 'TENTATIVE'),
          allowNull: false,
          defaultValue: 'PENDING',
          comment: 'RSVP status for this event'
        },
        arrival_time: {
          type: DataTypes.DATE,
          allowNull: true,
          comment: 'Expected arrival time'
        },
        departure_time: {
          type: DataTypes.DATE,
          allowNull: true,
          comment: 'Expected departure time'
        },
        pickup_required: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
          comment: 'Whether pickup transportation is needed'
        },
        drop_required: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
          comment: 'Whether drop transportation is needed'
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

    await queryInterface.addConstraint('event_guests', {
      fields: ['guest_id'],
      type: 'foreign key',
      name: 'event_guests_guest_id_fkey',
      references: {
        table: 'guests',
        field: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addConstraint('event_guests', {
      fields: ['event_id'],
      type: 'foreign key',
      name: 'event_guests_event_id_fkey',
      references: {
        table: 'events',
        field: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addIndex('event_guests', ['guest_id', 'event_id'], {
      name: 'event_guests_guest_event_unique_idx',
      unique: true,
      where: {deleted_at: null},
      transaction
    });

    await queryInterface.addIndex('event_guests', ['guest_id'], {
      name: 'event_guests_guest_id_idx',
      transaction
    });

    await queryInterface.addIndex('event_guests', ['event_id'], {
      name: 'event_guests_event_id_idx',
      transaction
    });

    await queryInterface.addIndex('event_guests', ['rsvp_status'], {
      name: 'event_guests_rsvp_status_idx',
      transaction
    });
  });
};

const down = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.dropTable('event_guests', {transaction});
  });
};

export {up, down};
