const { where } = require("sequelize");
const Logger = require("../utils/logger");
const logger = new Logger("BaseRepository");

class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async create(data, transaction = nullI) {
    const options = transaction ? { transaction } : {};
    const result = await this.model.create(data, options);
    return result;
  }

  async findById(id, options = {}) {
    return await this.model.findByPk(id, options);
  }
  async findAll(query = {}) {
    const {
      where = {},
      include = [],
      attributes,
      limit,
      offset,
      order = [["created_at", "DESC"]],
    } = query;

    const result = await this.model.findAndCountAll({
      where,
      include,
      attributes,
      limit,
      offset,
      order,
    });

    return {
      data: result.rows,
      total: result.count,
      limit: limit || result.count,
      offset: offset || 0,
    };
  }

  async update(id, data, transaction = null) {
    const options = {
      where: { id },
      returning: true,
      individualHooks: true,
    };
    if (transaction) {
      options.transaction = transaction;
    }

    const [affectedCount, affectedRows] = await this.model.update(
      data,
      options
    );
    if (affectedCount === 0) {
      return null;
    }

    return affectedRows[0];
  }

  async delete(id, transaction = null) {
    const options = {
      where: { id },
    };
    if (transaction) {
      options.transaction = transaction;
    }

    const deletedCount = await this.model.destroy(options);
    return deletedCount > 0;
  }

  async findOne(conditions, options = {}) {
    return await this.model.findOne({
      where: conditions,
      ...options,
    });
  }
}
