const express = require('express');
const router = express.Router();
const enqueteController = require('../controllers/enqueteController');

router.get('/enquetes', enqueteController.list);    

router.post('/enquetes', enqueteController.create);  

router.get('/enquetes/:id', enqueteController.getOne);

router.post('/enquetes/votar', enqueteController.vote);        



module.exports = router;