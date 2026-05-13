import {QueryInterface, DataTypes} from 'sequelize';

const up = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.createTable(
      'tasks',
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: DataTypes.UUIDV4,
          comment: 'Primary key - UUID'
        },
        event_id: {
          type: DataTypes.UUID,
          allowNull: false,
          comment: 'Foreign key to events table'
        },
        name: {
          type: DataTypes.STRING(255),
          allowNull: false,
          comment: 'Task name/title'
        },
        description: {
          type: DataTypes.TEXT,
          allowNull: true,
          comment: 'Task description'
        },
        eta: {
          type: DataTypes.DATE,
          allowNull: true,
          comment: 'Estimated time for task completion'
        },
        status: {
          type: DataTypes.ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'),
          allowNull: false,
          defaultValue: 'PENDING',
          comment: 'Task status'
        },
        assigned_vendor_id: {
          type: DataTypes.UUID,
          allowNull: true,
          comment: 'Foreign key to vendors table (optional)'
        },
        assigned_user_id: {
          type: DataTypes.UUID,
          allowNull: true,
          comment: 'Foreign key to users table (optional)'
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

    await queryInterface.addConstraint('tasks', {
      fields: ['event_id'],
      type: 'foreign key',
      name: 'tasks_event_id_fkey',
      references: {
        table: 'events',
        field: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addConstraint('tasks', {
      fields: ['assigned_vendor_id'],
      type: 'foreign key',
      name: 'tasks_assigned_vendor_id_fkey',
      references: {
        table: 'vendors',
        field: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addConstraint('tasks', {
      fields: ['assigned_user_id'],
      type: 'foreign key',
      name: 'tasks_assigned_user_id_fkey',
      references: {
        table: 'users',
        field: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addIndex('tasks', ['event_id'], {
      name: 'tasks_event_id_idx',
      transaction
    });

    await queryInterface.addIndex('tasks', ['assigned_vendor_id'], {
      name: 'tasks_assigned_vendor_id_idx',
      transaction
    });

    await queryInterface.addIndex('tasks', ['assigned_user_id'], {
      name: 'tasks_assigned_user_id_idx',
      transaction
    });

    await queryInterface.addIndex('tasks', ['status'], {
      name: 'tasks_status_idx',
      transaction
    });
  });
};

const down = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.dropTable('tasks', {transaction});
  });
};

export {up, down};
