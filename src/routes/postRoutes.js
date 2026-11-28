const { authMiddleware } = require("../middlewares/authMiddleware");
const postController = require("../controller/postController");

const router = require("./main.route");

router.post("/api/v1/post/regist", authMiddleware, postController.criarPost);
router.get("/api/v1/post/todos", postController.todosPosts)

module.exports = router;
