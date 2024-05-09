
module.exports = {
    async up(queryInterface, Sequelize) {
        return queryInterface.bulkInsert('news_tags', [
            {
                tag_id: 1,
                news_id: 1,
            },
            {
                tag_id: 2,
                news_id: 1,
            },
            {
                tag_id: 3,
                news_id: 1,
            },
        ]);
    },

    async down(queryInterface, Sequelize) {
        return queryInterface.bulkDelete('news_tags', null, {});
    }
};