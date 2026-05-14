



const express = require ("express");

const router = express.Router(); // buat endpoint

const { 
    create_user,
    encryptPassword
    } 
    = require ("../controllers/post.controller.js");

router.get ("/create_user", create_user);
router.post ("/encrypt-password", encryptPassword);

// router.post ("/course", create);

// router.delete ("/course", deleteIndex);
// router.delete ("/course/:id", deleteGetById);

// router.patch ("/course", updateIndex);
// router.patch ("/course/:id", updateGetById);

// router.put ("/course", putIndex);
// router.put ("/course/:id", putGetById);

module.exports = router;