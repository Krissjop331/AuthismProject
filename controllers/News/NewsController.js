const { validationResult } = require("express-validator");

const CustomError = require('../../Errors/errors');
const db = require("../../models/index");
const News = db.News;
const NewsResources = db.NewsResources;
const Tags = db.Tags;
const NewsTags = db.NewsTags;
const NewsResourcesMany = db.NewsResourcesMany;


class NewsController {

    async getAll(req, res) {
        try {
            const news = await News.findAll({
                include: [
                    {
                        model: NewsResources,
                    },
                    {
                        model: Tags,
                    }
                ]
            });
    
            if (!news || news.length === 0) {
                return CustomError.handleNotFound(res, "Новостей нет");
            }
    
            return res.status(200).json({ message: "Новости получены", news, status: 201 });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Что-то пошло не так" });
        }
    }

    async getId(req, res) {
        const {id, slug} = req.params || req.body;
        if(!id) return CustomError.handleBadRequest(res, "Неверно отправлен запрос");

        const news = await News.findOne({where: {id}, include: [{model: NewsResources}, {model: Tags}]});
        if(!news) return CustomError.handleNotFound(res, "Данной новости не существует");

        return res.status(200).json({message:"Новость получена", news})
    }

    async create(req, res) {

        const {title, description} = req.body || req.params;
        if(!req.body || !req.params) {
            return CustomError.handleBadRequest(res, "Данные не переданы");
        }
        
        const newsDublicate = await News.findOne({where: {title: title}});
        if(newsDublicate) return CustomError.handleDuplicateResource(res, "Данная новость уже существует с таким названием");

        const news = await News.create({
            title,
            slug: title.replace(/\s+/g, '-').toLowerCase(),
            description,
            looked: 0,
            createdAt: new Date(),
            updatedAt: new Date()
        })

        if(!news) return res.status(500).json({message: "Новость создать не удалось"})
            
        return res.status(201).json({message: "Новость создана", news}) 
    }

    // async create(req, res) {
    //     const errors = validationResult(req);
    //     if (!errors.isEmpty()) {
    //         return res.status(400).json({ errors: errors.array() });
    //     }

    //     const {title, description, url, type_id, module_id} = req.params || req.body;
    //     if(!req.body || !req.params) return CustomError.handleBadRequest(res, "Данные не переданы");
        
    //     const newsDublicate = await News.findOne({where: {title: title}});
    //     if(newsDublicate) return CustomError.handleDuplicateResource(res, "Данные ресурс уже существует с таким названием");

    //     let news = await News.create({
    //         title,
    //         slug: title.replace(/\s+/g, '-').toLowerCase(),
    //         description,
    //         url: url || '',
    //         file_patch: req.file || req.body.file || '',
    //         type_id,
    //         module_id
    //     })  
    //     if(!news) return res.status(500).json({message: "Ресурс создать не удалось"})

    //     const newsModule = await NewsModule.findOne({where: {id: module_id}})
    //     const newsType = await NewsType.findOne({where: {id: type_id}});
    //     if(newsModule && newsType) {
    //         return CustomError.handleNotFound(res, "Модуль или тип не найдены");
    //     }
    //     news = [...news, newsModule, newsType];

    //     return res.status(200).json({message: "Данные получены", news});
    // }

    // async update(req, res) {
    //     const errors = validationResult(req);
    //     if (!errors.isEmpty()) {
    //         return res.status(400).json({ errors: errors.array() });
    //     }

    //     const {id} = req.params || req.body;
    //     if(!id) return CustomError.handleBadRequest(res, "Неверно отправлен запрос");

    //     const news = await News.findOne({where: {id}, include: [{
    //             model: NewsModule
    //         },
    //         {
    //             model: NewsType
    //         }
    //     ]});
    //     if(!news) return CustomError.handleNotFound(res, "Ресурс не найден и не может быть обновлен");

    //     news.title = req.body.title || news.title;
    //     news.slug = req.body.title.replace(/\s+/g, '-').toLowerCase() || news.slug;
    //     news.description = req.body.description || news.description;
    //     news.url = req.body.url || news.url;
    //     news.file_patch = req.body.file || req.params.file || req.file || news.file_patch;
    //     news.type_id = req.body.type_id || req.params.type_id || news.type_id;
    //     news.module_id = req.body.module_id || req.params.module_id || news.module_id;
    //     await news.save();

    //     return res.status(200).json({message: "Ресурс обновлен", news})
    // }

    // async delete(req, res) {
    //     const {id} = req.params || req.body;
    //     if(!id) return CustomError.handleBadRequest(res, "Неверно отправлен запрос");

    //     const news = await News.findOne({where: {id}});
    //     if(!news) return CustomError.handleNotFound(res, "Ресурс не найден");

    //     await news.destroy();

    //     return res.status(200).json({message: "Ресурс успешно удален", status: 201});
    // }

    // // ---------------------------------------
    //     // ! MODULE
    // // ---------------------------------------

    // async getAllModules(req, res) {
    //     const newsModule = await NewsModule.findAll();
    //     if(!newsModule && newsModule.length < 0) return res.status(200).json({message: "Модули ресурсов не найдены", newsModule, status: 201});

    //     return res.status(200).json({message: "Модули ресурсов получены", module: newsModule, status: 201});
    // }

    // async getModule(req, res) {
    //     const {id} = req.params || req.body;
    //     if(!id || !req.body || !req.params) return CustomError.handleBadRequest(res);

    //     const newsModule = await NewsType.findByPk(id);
    //     if(!newsModule) return CustomError.handleNotFound(res);

    //     return res.status(200).json({message: "Модуль получен", type: newsModule, status: 201});
    // }

    // async createModule(req, res) {
    //     const errors = validationResult(req);
    //     if (!errors.isEmpty()) {
    //         return res.status(400).json({ errors: errors.array() });
    //     }

    //     const {module} = req.params || req.body;  
    //     if(!module || !req.body || !req.params) return CustomError.handleBadRequest(res);
    //     const resourceDublicate = await NewsModule.findOne({where: {module: module.toLowerCase()}});
    //     if(resourceDublicate) return CustomError.handleDuplicateResource(res, "Такой модуль уже существует");


    //     const newsModule = await NewsModule.create({
    //         module
    //     });
    //     if(!newsModule) return res.status(403).json({message: "Модуль не удалось добавить", status: 403});
        

    //     return res.status(200).json({message: "Модуль добавлен", module: newsModule, status: 201});
    // }

    // async updateModule(req, res) {
    //     const errors = validationResult(req);
    //     if (!errors.isEmpty()) {
    //         return res.status(400).json({ errors: errors.array() });
    //     }

    //     const {id, module} = req.params || req.body;
    //     if(!id || !req.body || !req.params) return CustomError.handleBadRequest(res);

    //     const newsModule = await NewsModule.findByPk(id);
    //     const resourceDublicate = await NewsModule.findOne({where: {module: module.toLowerCase()}});
    //     if(!newsModule) return CustomError.handleNotFound(res);
    //     if(resourceDublicate) return CustomError.handleDuplicateResource(res, "Такой модуль уже существует");

    //     newsModule.module = module || newsModule.module;
    //     await newsModule.save();

    //     return res.status(200).json({message: "Модуль обновлен", module: newsModule, status: 201});
    // }

    // async deleteModule(req, res) {
    //     const {id, module} = req.params || req.body;
    //     if(!id || !req.body || !req.params) return CustomError.handleBadRequest(res);

    //     const newsModule = await NewsModule.findOne({where: {
    //         id,
    //         module
    //     }})
    //     if(!newsModule) return CustomError.handleInvalidData(res, "Удалять нечего");
        
    //     await newsModule.destroy();

    //     return res.status(200).json({message: "Модуль удален", status: 201})
    // }

    // // ---------------------------------------
    //     // ! TYPE
    // // ---------------------------------------

    // async getAllTypes(req, res) {
    //     const newsType = await NewsType.findAll();
    //     if(!newsType && newsType.length < 0) return res.status(200).json({message: "Типы ресурсов не найдены", newsType, status: 201});

    //     return res.status(200).json({message: "Типы ресурсов получены", type: newsType, status: 201});
    // }

    // async getType(req, res) {
    //     const {id} = req.params || req.body;
    //     if(!id || !req.body || !req.params) return CustomError.handleBadRequest(res);

    //     const newsType = await NewsType.findByPk(id);
    //     if(!newsType) return CustomError.handleNotFound(res);

    //     return res.status(200).json({message: "Тип получен", type: newsType, status: 201});
    // }

    // async createType(req, res) {
    //     const errors = validationResult(req);
    //     if (!errors.isEmpty()) {
    //         return res.status(400).json({ errors: errors.array() });
    //     }
    //     if(!req.body) return CustomError.handleBadRequest(res);
    //     const resourceDublicate = await NewsType.findOne({where: {type: type.toLowerCase()}});
    //     if(resourceDublicate) return CustomError.handleDuplicateResource(res, "Такой тип уже существует");
    //     const newsType = await NewsType.create({
    //         type: req.body.type
    //     });
    //     if(!newsType) return res.status(403).json({message: "Тип не удалось добавить", status: 403});
        
    //     return res.status(200).json({message: "Тип добавлен", type: newsType, status: 201});
    // }

    // async updateType(req, res) {
    //     const errors = validationResult(req);
    //     if (!errors.isEmpty()) {
    //         return res.status(400).json({ errors: errors.array() });
    //     }

    //     const {id, type} = req.params || req.body;
    //     if(!id || !req.body || !req.params) return CustomError.handleBadRequest(res);

    //     const newsType = await NewsType.findByPk(id);
    //     const resourceDublicate = await NewsType.findOne({where: {type: type.toLowerCase()}});
    //     if(!newsType) return CustomError.handleNotFound(res);
    //     if(resourceDublicate) return CustomError.handleDuplicateResource(res, "Такой тип уже существует");

    //     newsType.type = type || newsType.type;
    //     await newsType.save();

    //     return res.status(200).json({message: "Тип обновлен", type: newsType, status: 201});
    // }   

    // async deleteType(req, res) {
    //     const {id, type} = req.params || req.body;
    //     if(!id || !req.body || !req.params) return CustomError.handleBadRequest(res);

    //     const resourceType = await NewsType.findOne({where: {
    //         id,
    //         type
    //     }})
    //     if(!resourceType) return CustomError.handleInvalidData(res, "Удалять нечего");
        
    //     await resourceType.destroy();

    //     return res.status(200).json({message: "Тип удален", status: 201})
    // }

}

module.exports = new NewsController();