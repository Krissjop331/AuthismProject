
module.exports = {
    async up(queryInterface, Sequelize) {
        return queryInterface.bulkInsert('news', [
            {
                title: "Comment 1",
                slug: 121,
                description: 34,
                looked: 0,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        ]);
    },

    async down(queryInterface, Sequelize) {
        return queryInterface.bulkDelete('news', null, {});
    }
};