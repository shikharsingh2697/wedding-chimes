import {QueryInterface, DataTypes} from 'sequelize';

const up = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.createTable(
      'wedding_users',
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: DataTypes.UUIDV4,
          comment: 'Primary key - UUID'
        },
        user_id: {
          type: DataTypes.UUID,
          allowNull: false,
          comment: 'Foreign key to users table'
        },
        wedding_id: {
          type: DataTypes.UUID,
          allowNull: false,
          comment: 'Foreign key to weddings table'
        },
        role: {
          type: DataTypes.ENUM('OWNER', 'PLANNER', 'FAMILY', 'VENDOR', 'GUEST'),
          allowNull: false,
          comment: 'User role in the wedding'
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

    await queryInterface.addConstraint('wedding_users', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'wedding_users_user_id_fkey',
      references: {
        table: 'users',
        field: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addConstraint('wedding_users', {
      fields: ['wedding_id'],
      type: 'foreign key',
      name: 'wedding_users_wedding_id_fkey',
      references: {
        table: 'weddings',
        field: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addIndex('wedding_users', ['user_id', 'wedding_id'], {
      name: 'wedding_users_user_wedding_unique_idx',
      unique: true,
      where: {deleted_at: null},
      transaction
    });

    await queryInterface.addIndex('wedding_users', ['user_id'], {
      name: 'wedding_users_user_id_idx',
      transaction
    });

    await queryInterface.addIndex('wedding_users', ['wedding_id'], {
      name: 'wedding_users_wedding_id_idx',
      transaction
    });
  });
};

const down = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.dropTable('wedding_users', {transaction});
  });
};

export {up, down};
