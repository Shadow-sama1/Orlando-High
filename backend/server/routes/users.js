const express = require('express');
const { getUsers, getUser, updateUser, deleteUser } = require('../controllers/users');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

const router = express.Router();

router.get('/', auth, role('admin'), getUsers);
router.get('/:id', auth, getUser);
router.put('/:id', auth, role('admin'), updateUser);
router.delete('/:id', auth, role('admin'), deleteUser);

module.exports = router;