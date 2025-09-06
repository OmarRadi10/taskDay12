const {app} = require('./index')
const {register} = require('./controllers/registerController')
const {login} = require('./controllers/loginController')
const {users} = require('./controllers/usersController')
const {deleteUser} = require('./controllers/deleteUserController')
const {logout} = require('./controllers/logoutController')
const {sendOtp, resetPassword} = require('./controllers/otpController')
const {
    getAllProducts,
    getProductById,
    addProduct,
    deleteProduct,
    editProduct
} = require('./controllers/productsController')

// User authentication routes
app.post('/register', register)
app.post('/login', login)
app.post('/users', users)
app.delete('/delete-user', deleteUser)
app.get('/logout', logout)

// Password reset routes
app.post('/send-otp', sendOtp)
app.post('/new-password', resetPassword)

// Product routes
app.get('/products', getAllProducts)
app.get('/product/:id', getProductById)
app.post('/add-product', addProduct)
app.delete('/delete-product', deleteProduct)
app.put('/edit-product/:id', editProduct)