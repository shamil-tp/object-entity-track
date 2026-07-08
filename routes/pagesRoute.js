const { Home } = require('../controllers/pagesController')
const router = require('express').Router()

router
    .route('/home')
    .get(Home)

module.exports = router