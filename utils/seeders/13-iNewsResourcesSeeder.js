
module.exports = {
    async up(queryInterface, Sequelize) {
        return queryInterface.bulkInsert('news_resources', [
            {
                title: "file",
                url: 'user/image/ttt.txt',
            },
            {
                title: "Link",
                url: 'http://localhost:3000/api/users/update/admin/6',
            },
            {
                title: "image",
                url: 'user/image/ttt.png',
            },
        ]);
    },

    async down(queryInterface, Sequelize) {
        return queryInterface.bulkDelete('news', null, {});
    }
};