module.exports = (sequelize, DataTypes) => {
    const NewsResourcesMany = sequelize.define("NewsResourcesMany", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        }
    }, {
        tableName: 'news_resources_many',
        timestamps: false
    });

    return NewsResourcesMany;
};