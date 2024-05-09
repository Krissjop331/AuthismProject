module.exports = (sequelize, DataTypes) => {
    const News = sequelize.define("News", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        title: {
            type: DataTypes.STRING,
        },
        slug: {
            type: DataTypes.STRING,
        },
        description: {
            type: DataTypes.STRING,
        },
        looked: {
            type: DataTypes.INTEGER,
        }
    }, {
        tableName: 'news'
    });

    News.associate = function(models) {
        News.belongsToMany(models.Tags, { through: 'news_tags', timestamps: false, foreignKey: 'news_id' });
        News.belongsToMany(models.NewsResources, { through: 'news_resources_many', timestamps: false, foreignKey: 'news_id' });

    }

    return News;
};