import { Router } from "express";
import { CategoryController } from "../controllers/category.controller.ts";
import { createCategoryValidator } from "../validators/category.ts";
import { validate } from "../middlewares/validateData.ts";

export class CategoryRoutes {
    static get router(): Router {
        const router = Router();
        const categoryController = new CategoryController();

        router.post('/', createCategoryValidator, validate, categoryController.createCategory);
        router.get('/', categoryController.getCategories);

        return router;
    }
}